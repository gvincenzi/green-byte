<p align="center">
  <img src="./img/icon.svg" width="110" height="110" alt="Logo Green Byte" />
</p>

<h1 align="center">🌿 Green Byte — Byte Verde / Octet Vert</h1>

<p align="center">
  Osservatorio sulla sobrietà digitale e simulatore cittadino d'impronta carbonio (ADEME / EcoIndex), 100% statico, bilingue (IT/FR) e PWA.<br />
  <em>Observatoire de sobriété numérique et simulateur citoyen d'empreinte carbone (ADEME / EcoIndex), 100 % statique, bilingue (IT/FR) et PWA.</em>
</p>

<p align="center">
  <a href="https://gvincenzi.github.io/green-byte/" target="_blank">
    <strong>🌐 Accedi al sito / Accéder au site : gvincenzi.github.io/green-byte</strong>
  </a>
</p>

---

Progetto civico indipendente e non ufficiale, progettato secondo i principi dell'**ecodesign web** (zero framework, zero font esterni, zero cookie, zero tracciamento). Tutti i calcoli avvengono lato client tramite dataset locali Open Data e **`localStorage`** per salvare esclusivamente le preferenze dell'utente (lingua e parametri del simulatore).

*Projet civique indépendant et non officiel, conçu selon les principes de l'**écoconception web** (zéro framework, zéro police externe, zéro cookie, zéro traçage). Tous les calculs s'effectuent côté client via des jeux de données Open Data locaux et le **`localStorage`** pour mémoriser uniquement les préférences utilisateur (langue et réglages du simulateur).*

---

## ✨ Funzionalità principali / Fonctionnalités principales

### 🇮🇹 Italiano
- **1. Osservatorio Istituzionale, Sociale & Benchmark** :
  - Monitoraggio di portali pubblici (FR/IT/UE), associazioni sociali (*Les Restos du Cœur*, *Secours Populaire*, *Emergency*, *Caritas*, *Amnesty International*), riferimenti internazionali di sobrietà (*GOV.UK*, *Low-tech Magazine*, *Wikipedia*) e casi studio open source (*PoC*).
  - Filtri istantanei per **Paese** e **Categoria** + esportazione diretta dei dati filtrati in **CSV** e **JSON**.
  - **Calcolatore « Effetto Scala »** : confronta l'impatto attuale di un sito con lo scenario ottimizzato in **Classe A (180 Ko, ~1,20 gCO₂e/visita)** su traffico annuo regolabile (`100k`–`500M` visite/anno), calcolando CO₂e risparmiata, terabyte di rete risparmiati e 3 equivalenze ADEME su tre livelli (*Attuale*, *Se Classe A*, *Risparmio*) con palette colori A–G.
- **2. Simulatore Cittadino (due strumenti separati)** :
  - **A. Confronto singola riunione (Online vs Bar)** : confronta chiamate leggere WebRTC/P2P (solo audio o video), videoconferenze cloud SD/HD e l'incontro dal vivo al bar (caffè espresso + tragitto a piedi/bici, trasporto pubblico o auto), mostrando come il digitale sobrio liberi budget carbonio per la socialità reale.
  - **B. Bilancio annuale (Usi Quotidiani & Dispositivi)** : stima l'impronta digitale annua complessiva includendo riunioni, email con allegati (5 Mo), post video social (30s), streaming video (SD/HD/4K su Wi-Fi vs 4G/5G) e ciclo di vita/fabbricazione dei dispositivi, con barre di ripartizione in CSS puro.
- **Esperienza Mobile, PWA & Tema** : supporto nativo chiaro/scuro (`prefers-color-scheme`), navigazione a tab, zero dipendenze esterne e installazione PWA (`manifest.json`).

### 🇫🇷 Français
- **1. Observatoire Institutionnel, Social & Références** :
  - Suivi des portails publics (FR/IT/UE), d'associations sociales (*Les Restos du Cœur*, *Secours Populaire*, *Emergency*, *Caritas*, *Amnesty International*), de références internationales de sobriété (*GOV.UK*, *Low-tech Magazine*, *Wikipedia*) et d'études de cas open source (*PoC*).
  - Filtres instantanés par **Pays** et **Catégorie** + export direct des données filtrées en **CSV** et **JSON**.
  - **Calculateur « Effet d'Échelle »** : compare l'impact actuel d'un site au scénario optimisé en **Classe A (180 Ko, ~1,20 gCO₂e/visite)** sur un trafic annuel ajustable (`100k`–`500M` visites/an), avec économies de CO₂e, téraoctets réseau et 3 équivalences ADEME sur trois lignes (*Actuel*, *Si Classe A*, *Économie*) avec palette A–G.
- **2. Simulateur Citoyen (deux outils distincts)** :
  - **A. Comparatif par réunion (En ligne vs Bar)** : compare appels légers WebRTC/P2P (audio seul ou vidéo), visioconférences cloud SD/HD et rencontre au bar (café + trajet à pied/vélo, transport public ou voiture), démontrant comment le numérique sobre libère du budget carbone pour la convivialité réelle.
  - **B. Bilan annuel (Usages Quotidiens & Appareils)** : estime l'empreinte annuelle globale en incluant réunions, e-mails avec PJ (5 Mo), posts vidéo social (30s), streaming vidéo (SD/HD/4K en Wi-Fi vs 4G/5G) et fabrication/durée de vie des équipements, avec barres de répartition en CSS pur.
- **Expérience Mobile, PWA & Thème** : thème clair/sombre natif (`prefers-color-scheme`), navigation par onglets, zéro dépendance externe et installation PWA (`manifest.json`).

---

## 🛠️ Stack tecnico / Stack technique

- **HTML5** semantico, SVG inline & **PWA** (`manifest.json`)
- **CSS3 moderno** (Variabili CSS, Grid/Flexbox, `prefers-color-scheme`, grafici a barre in CSS puro)
- **JavaScript Vanilla (ES6+)** — zero dipendenze, zero framework, budget `< 60 Ko` e `< 250` nodi DOM
- **Archiviazione client** : `localStorage` esclusivamente per lingua e parametri del simulatore

### Struttura del progetto / Structure du projet

```text
/
├── index.html               # Struttura principale, header SVG e navigazione a tab
├── manifest.json            # Configurazione PWA (installazione mobile)
├── icon.svg                 # Logo vettoriale (foglia + nodo digitale)
├── img/
│   ├── icon-192.png         # Favicon & icona PWA / Apple Touch Icon
│   └── icon-512.png         # Icona PWA & anteprima social (Open Graph / X)
├── css/
│   └── style.css            # Design system sobrio, badge A-G, barre CSS e dark mode
├── js/
│   ├── i18n.js              # Dizionario completo bilingue (IT / FR)
│   └── app.js               # Osservatorio, Effetto Scala, Simulatore & export CSV/JSON
├── data/
│   ├── institutions.json    # Dataset Open Data (metriche tecniche, traffico e fonti)
│   └── targets.json         # Lista URL target per il monitoraggio
├── LICENSE                  # Licenza MIT
└── README.md                # Documentazione bilingue
```

---

## 📊 Fonti dei dati e Metodologia / Sources des données et Méthodologie

- **EcoIndex (GreenIT.fr)** : punteggio `0–100` (classi `A–G`) calcolato su peso della pagina (Ko), numero di richieste HTTP e nodi DOM.
- **Base Empreinte® (ADEME) & ISPRA** :
  - Auto termica : `~200 gCO₂e/km`
  - Volo Roma–Parigi A/R : `~340 kgCO₂e` (~2 200 km a ~155 gCO₂e/pkm)
  - Bottiglia PET (1,5 L) : `~160 gCO₂e`
  - Caffè espresso al bar : `~35 gCO₂e`
  - Email con allegato 5 Mo (inclusa archiviazione 1 anno) : `~35 gCO₂e`
  - Post video social 30s (upload HD + transcodifica + ~100 view 4G/5G) : `~45 gCO₂e`
  - Streaming video (SD `~24 gCO₂e/h`, HD `~37 gCO₂e/h`, 4K `~150 gCO₂e/h`, fattore `~2,2x` su rete mobile 4G/5G)
  - Fabbricazione media dispositivo (PC/Smartphone) : `~80 kgCO₂e` ammortizzati sugli anni di utilizzo
- **Fonti di traffico** : *Observatoire Vos Démarches Essentielles* (DINUM), *Bilancio Sociale INPS*, rapporti pubblici delle istituzioni/ONG e stime di riferimento.

---

## 🚀 Avvio in locale / Lancer le projet en local

Poiché l'app carica `data/institutions.json` tramite `fetch()`, deve essere servita tramite un server HTTP locale (l'apertura diretta via `file://` è bloccata dai browser).

```bash
# Clona il repository / Cloner le dépôt
git clone https://github.com/gvincenzi/green-byte.git
cd green-byte

# Avvia un server locale (a scelta) / Lancer un serveur local (au choix) :
python3 -m http.server 8000
# oppure / ou :
npx serve .
```

Apri poi `http://localhost:8000` (o la porta indicata) nel browser.

---

## 👤 Autore / Auteur

[**Giuseppe Vincenzi**](https://gvincenzi.github.io/)

---

## 📄 Licenza / Licence

Questo progetto è distribuito sotto licenza **MIT**. Consulta il file [LICENSE](./LICENSE) per maggiori informazioni.  
*Ce projet est distribué sous licence **MIT**. Voir le fichier [LICENSE](./LICENSE) pour plus d'informations.*
