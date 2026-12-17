#!/usr/bin/env python3
"""
Green Byte — Script di Audit Automatico Open Data
Legge data/targets.json, misura peso (Ko), richieste HTTP e nodi DOM
(via ecoindex-cli o fallback Playwright), calcola EcoIndex e gCO2e/visita
e aggiorna data/institutions.json preservando traffico e fonti.
"""

import json
import os
import shutil
import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TARGETS_FILE = ROOT / "data" / "targets.json"
INSTITUTIONS_FILE = ROOT / "data" / "institutions.json"

# Quantili ufficiali EcoIndex (GreenIT.fr)
Q_DOM = [0, 47, 75, 159, 233, 298, 358, 417, 476, 537, 603, 674, 753, 843, 949, 1076, 1237, 1459, 1801, 2473, 594601]
Q_REQ = [0, 2, 15, 25, 34, 42, 49, 56, 63, 70, 78, 86, 95, 105, 117, 130, 147, 170, 205, 281, 3920]
Q_SIZE = [0, 1.37, 144.7, 319.53, 479.46, 631.97, 783.38, 937.91, 1098.62, 1265.47, 1448.32, 1648.27, 1876.08, 2142.06, 2465.37, 2866.31, 3401.59, 4155.73, 5400.08, 8037.54, 223212.26]


def calc_quantile(quantiles: list[float], val: float) -> float:
    for i in range(1, len(quantiles)):
        if val < quantiles[i]:
            return (i - 1) + (val - quantiles[i - 1]) / (quantiles[i] - quantiles[i - 1])
    return float(len(quantiles) - 1)


def compute_ecoindex(dom_nodes: int, requests_count: int, weight_kb: float) -> int:
    q_dom = calc_quantile(Q_DOM, dom_nodes)
    q_req = calc_quantile(Q_REQ, requests_count)
    q_size = calc_quantile(Q_SIZE, weight_kb)
    score = 100.0 - (5.0 * (3.0 * q_dom + 2.0 * q_req + q_size)) / 6.0
    return max(0, min(100, round(score)))


def eco_grade(score: int) -> str:
    if score >= 75:
        return "A"
    if score >= 65:
        return "B"
    if score >= 50:
        return "C"
    if score >= 35:
        return "D"
    if score >= 20:
        return "E"
    if score >= 5:
        return "F"
    return "G"


def compute_co2(ecoindex: int) -> float:
    # Formula ufficiale EcoIndex: 2 + 2 * (50 - ecoindex) / 100
    return round(2.0 + (2.0 * (50 - ecoindex)) / 100.0, 2)


def audit_with_ecoindex_cli(url: str) -> dict | None:
    """Tenta l'analisi tramite ecoindex-cli se installato nel sistema."""
    cli = shutil.which("ecoindex-cli")
    if not cli:
        return None
    try:
        with tempfile.TemporaryDirectory() as tmpdir:
            out_json = Path(tmpdir) / "result.json"
            cmd = [cli, "analyze", "--url", url, "--output-format", "json", "--json-file", str(out_json)]
            res = subprocess.run(cmd, capture_output=True, text=True, timeout=60)
            if res.returncode == 0 and out_json.exists():
                data = json.loads(out_json.read_text(encoding="utf-8"))
                item = data[0] if isinstance(data, list) and data else data
                if isinstance(item, dict) and "ecoindex" in item:
                    score = round(float(item["ecoindex"]))
                    return {
                        "page_weight_kb": round(float(item.get("size", 0)) / 1024) or 1,
                        "requests": int(item.get("requests", 1)),
                        "dom_nodes": int(item.get("nodes", 1)),
                        "ecoindex": score,
                        "grade": item.get("grade") or eco_grade(score),
                        "gco2e_per_visit": round(float(item.get("ges", compute_co2(score))), 2),
                    }
    except Exception as exc:
        print(f"  [ecoindex-cli fallback] {url}: {exc}")
    return None


def audit_with_playwright(url: str) -> dict | None:
    """Analisi headless tramite Playwright + formula ufficiale EcoIndex."""
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print("Playwright non installato. Esegui: pip install playwright && playwright install chromium")
        return None

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(
                viewport={"width": 1920, "height": 1080},
                user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
            )
            page = context.new_page()

            req_count = 0
            total_bytes = 0

            def on_response(response):
                nonlocal req_count, total_bytes
                req_count += 1
                try:
                    headers = response.headers
                    if "content-length" in headers:
                        total_bytes += int(headers["content-length"])
                    else:
                        body = response.body()
                        total_bytes += len(body)
                except Exception:
                    pass

            page.on("response", on_response)
            page.goto(url, wait_until="networkidle", timeout=45000)
            page.wait_for_timeout(1500)
            dom_nodes = int(page.evaluate("document.querySelectorAll('*').length"))
            browser.close()

            weight_kb = max(1, round(total_bytes / 1024))
            req_count = max(1, req_count)
            dom_nodes = max(1, dom_nodes)
            score = compute_ecoindex(dom_nodes, req_count, weight_kb)

            return {
                "page_weight_kb": weight_kb,
                "requests": req_count,
                "dom_nodes": dom_nodes,
                "ecoindex": score,
                "grade": eco_grade(score),
                "gco2e_per_visit": compute_co2(score),
            }
    except Exception as exc:
        print(f"  [errore Playwright] {url}: {exc}")
        return None


def main() -> int:
    if not TARGETS_FILE.exists():
        print(f"File target mancante: {TARGETS_FILE}", file=sys.stderr)
        return 1

    targets = json.loads(TARGETS_FILE.read_text(encoding="utf-8"))

    # Carica il dataset esistente per preservare metadata, baseline e fallback metriche
    existing_data = {}
    existing_by_id = {}
    if INSTITUTIONS_FILE.exists():
        existing_data = json.loads(INSTITUTIONS_FILE.read_text(encoding="utf-8"))
        existing_by_id = {s["id"]: s for s in existing_data.get("sites", []) if "id" in s}

    updated_sites = []
    for target in targets:
        sid = target["id"]
        url = target["url"]
        print(f"Analisi di {target['name']} ({url})...")

        metrics = audit_with_ecoindex_cli(url) or audit_with_playwright(url)
        if not metrics:
            prev = existing_by_id.get(sid)
            if prev:
                print(f"  -> Uso metriche precedenti per {sid} (sito non raggiungibile).")
                metrics = {
                    "page_weight_kb": prev["page_weight_kb"],
                    "requests": prev["requests"],
                    "dom_nodes": prev["dom_nodes"],
                    "ecoindex": prev["ecoindex"],
                    "grade": prev["grade"],
                    "gco2e_per_visit": prev["gco2e_per_visit"],
                }
            else:
                print(f"  -> Saltato {sid}: nessuna metrica precedente disponibile.")
                continue

        merged = {
            "id": sid,
            "name": target["name"],
            "url": url,
            "country": target["country"],
            "category": target["category"],
            **metrics,
            "annual_visits": target["annual_visits"],
            "traffic_source_fr": target["traffic_source_fr"],
            "traffic_source_it": target["traffic_source_it"],
        }
        updated_sites.append(merged)
        print(f"  -> OK: {metrics['grade']} ({metrics['ecoindex']}/100), {metrics['page_weight_kb']} Ko, {metrics['gco2e_per_visit']} gCO2e")

    output = {
        "metadata": {
            "version": existing_data.get("metadata", {}).get("version", "1.0.0"),
            "last_updated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
            "methodology": "EcoIndex (GreenIT.fr) & Base Empreinte ADEME",
            "license": "MIT / Open Data",
            "author": "Giuseppe Vincenzi - Civic Tech Hub",
        },
        "baseline_class_a": existing_data.get(
            "baseline_class_a",
            {
                "label_fr": "Scénario Sobriété (Classe A)",
                "label_it": "Scenario Sobrietà (Classe A)",
                "page_weight_kb": 180,
                "requests": 12,
                "dom_nodes": 190,
                "ecoindex": 90,
                "grade": "A",
                "gco2e_per_visit": 1.20,
            },
        ),
        "sites": updated_sites,
    }

    INSTITUTIONS_FILE.write_text(json.dumps(output, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Dataset aggiornato con successo ({len(updated_sites)} siti).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
