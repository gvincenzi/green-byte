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

Progetto civico indipendente e non ufficiale, progettato secondo i principi dell'**ecodesign web** (zero framework, zero font esterni, zero cookie, zero tracciamento, budget `< 180 Ko` / Classe A). Tutti i calcoli avvengono lato client tramite dataset locali Open Data e **`localStorage`** per salvare esclusivamente le preferenze dell'utente (lingua e parametri del simulatore).

*Projet civique indépendant et non officiel, conçu selon les principes de l'**écoconception web** (zéro framework, zéro police externe, zéro cookie, zéro traçage, budget `< 180 Ko` / Classe A). Tous les calculs s'effectuent côté client via des jeux de données Open Data locaux et le **`localStorage`** pour mémoriser uniquement les préférences utilisateur (langue et réglages du simulateur).*

---

## ✨ Funzionalità principali / Fonctionnalités principales

### 🇮🇹 Italiano
- **1. Osservatorio Istituzionale, Sociale & Benchmark** :
  - Monitoraggio settimanale automatizzato di portali pubblici (FR/IT/UE), associazioni sociali (*Emmaüs France*, *Secours Populaire Français*, *Emergency*, *Caritas Italiana*, *MSF*), riferimenti internazionali di sobrietà (*GOV.UK*, *Low-tech Magazine*, *Wikipedia*) e casi studio open source (*PoC*).
  - Filtri istantanei per **Paese** e **Categoria**, layout responsive a card su mobile (`< 768px`) ed esportazione diretta dei dati filtrati in **CSV** e **JSON**.
  - **Calcolatore « Effetto Scala »** : confronta l'impatto attuale di un sito con lo scenario ottimizzato in **Classe A (180 Ko, ~1,20 gCO₂e/visita)** su traffico annuo regolabile (`100k`–`500M` visite/anno), calcolando CO₂e risparmiata, terabyte di rete risparmiati e 3 equivalenze ADEME con palette colori A–G.
- **2. Simulatore Cittadino (due strumenti separati)** :
  - **A. Confronto singola riunione (Online vs Bar)** : confronta chiamate leggere WebRTC/P2P (solo audio o video), videoconferenze cloud SD/HD e l'incontro dal vivo al bar (caffè espresso + tragitto a piedi/bici, trasporto pubblico o auto) su una singola riunione da 30 minuti, con callout divulgativo e nota metodologica espandibile (`<details>`).
  - **B. Bilancio annuale (3 Profili Tipo)** : confronta tre profili scientifici selezionabili — **Sobrio** (`65 kgCO₂e/anno`), **Medio** (`157 kgCO₂e/anno`) e **Intensivo** (`584 kgCO₂e/anno`) — visualizzando tramite barra impilata CSS la ripartizione tra **fabbricazione dispositivi** e **usi quotidiani/rete**, oltre alle equivalenze ADEME.
- **3. Il Paradosso della Stanza** :
  - Mappa vettoriale SVG interattiva che mostra il percorso fisico reale (hub IXP, cavi sottomarini atlantici, data center UE/USA vs condivisione locale Bluetooth/Wi-Fi Direct) di un messaggio o file inviato a una persona distante **2 metri** nella stessa stanza.
- **Esperienza Mobile, PWA & Tema** : supporto nativo chiaro/scuro (`prefers-color-scheme`), navigazione a tab, zero dipendenze esterne e installazione PWA (`manifest.json`).

### 🇫🇷 Français
- **1. Observatoire Institutionnel, Social & Références** :
  - Suivi hebdomadaire automatisé des portails publics (FR/IT/UE), d'associations sociales (*Emmaüs France*, *Secours Populaire Français*, *Emergency*, *Caritas Italiana*, *MSF*), de références internationales de sobriété (*GOV.UK*, *Low-tech Magazine*, *Wikipedia*) et d'études de cas open source (*PoC*).
  - Filtres instantanés par **Pays** et **Catégorie**, affichage responsive en cartes sur mobile (`< 768px`) et export direct des données filtrées en **CSV** et **JSON**.
  - **Calculateur « Effet d'Échelle »** : compare l'impact actuel d'un site au scénario optimisé en **Classe A (180 Ko, ~1,20 gCO₂e/visite)** sur un trafic annuel ajustable (`100k`–`500M` visites/an), avec économies de CO₂e, téraoctets réseau et 3 équivalences ADEME avec palette A–G.
- **2. Simulateur Citoyen (deux outils distincts)** :
  - **A. Comparatif par réunion (En ligne vs Bar)** : compare appels légers WebRTC/P2P (audio seul ou vidéo), visioconférences cloud SD/HD et rencontre au bar (café + trajet à pied/vélo, transport public ou voiture) sur une réunion de 30 minutes, avec encadré pédagogique et note méthodologique dépliable (`<details>`).
  - **B. Bilan annuel (3 Profils Types)** : compare trois profils scientifiques sélectionnables — **Sobre** (`65 kgCO₂e/an`), **Moyen** (`157 kgCO₂e/an`) et **Intensif** (`584 kgCO₂e/an`) — avec barre empilée en CSS pur illustrant la part **fabrication des appareils** vs **usages quotidiens et réseau**, ainsi que les équivalences ADEME.
- **3. Le Paradoxe de la Pièce** :
  - Carte vectorielle SVG interactive illustrant le trajet physique réel (hub IXP, câbles sous-marins atlantiques, data centers UE/USA vs partage local Bluetooth/Wi-Fi Direct) d'un message ou fichier envoyé à une personne située à **2 mètres** dans la même pièce.
- **Expérience Mobile, PWA & Thème** : thème clair/sombre natif (`prefers-color-scheme`), navigation par onglets, zéro dépendance externe et installation PWA (`manifest.json`).

---

## 🛠️ Stack tecnico / Stack technique

- **HTML5** semantico, SVG inline, `<details>` nativi & **PWA** (`manifest.json`)
- **CSS3 moderno** (Variabili CSS, Grid/Flexbox, `prefers-color-scheme`, grafici a barre in CSS puro)
- **JavaScript Vanilla (ES6+)** — zero dipendenze, zero framework, Classe A (`< 180 Ko`)
- **Archiviazione client** : `localStorage` esclusivamente per lingua e preferenze del simulatore
- **Audit Open Data automatizzato** : Python + Playwright (`scripts/audit.py`) via GitHub Actions ogni domenica (`weekly-audit.yml`) e deploy continuo su GitHub Pages (`deploy.yml`)

### Struttura del progetto / Structure du projet

```text
/
├── .github/workflows/
│   ├── deploy.yml           # Deploy automatico su GitHub Pages
│   └── weekly-audit.yml     # Audit settimanale EcoIndex (domenica 03:00 UTC)
├── index.html               # Struttura principale, header SVG e navigazione a tab
├── manifest.json            # Configurazione PWA (installazione mobile)
├── img/
│   ├── icon.svg             # Logo vettoriale (foglia + nodo digitale)
│   ├── icon-192.png         # Favicon & icona PWA / Apple Touch Icon
│   └── icon-512.png         # Icona PWA & anteprima social (Open Graph / X)
├── css/
│   └── style.css            # Design system sobrio, badge A-G, card mobile e dark mode
├── js/
│   ├── i18n.js              # Dizionario completo bilingue (IT / FR)
│   └── app.js               # Osservatorio, Effetto Scala, Simulatore, Paradosso Stanza & export
├── data/
│   ├── institutions.json    # Dataset Open Data (metriche tecniche, traffico e fonti)
│   └── targets.json         # Lista URL target per il monitoraggio settimanale
├── scripts/
│   └── audit.py             # Script Python (ecoindex-cli / Playwright) per aggiornamento dati
├── LICENSE                  # Licenza MIT
└── README.md                # Documentazione bilingue
```

---

## 📊 Fonti dei dati e Metodologia / Sources des données et Méthodologie

- **EcoIndex (GreenIT.fr)** : punteggio `0–100` (classi `A–G`) calcolato su peso della pagina (Ko), numero di richieste HTTP e nodi DOM.
- **Base Empreinte® (ADEME) & ISPRA** :
  - Auto termica : `~200 gCO₂e/km` (trasporto pubblico urbano : `~15 gCO₂e/km`, treno alta velocità TGV : `~2 gCO₂e/km`)
  - Volo Roma–Parigi A/R : `~340 kgCO₂e` (~2 200 km)
  - Bottiglia PET (1,5 L) : `~160 gCO₂e`
  - Caffè espresso al bar : `~35 gCO₂e`
  - Riunione online 30 min (per partecipante) : Audio WebRTC/P2P `~6,7 gCO₂e`, Video WebRTC/P2P `~18,3 gCO₂e`, Videoconferenza SD `~19,7 gCO₂e`, HD `~48,3 gCO₂e`
  - Profili annuali tipo (hardware ammortizzato sugli anni di utilizzo + rete/usi quotidiani) : Sobrio `65 kgCO₂e`, Medio `157 kgCO₂e`, Intensivo `584 kgCO₂e`
- **Fonti di traffico** : *Observatoire Vos Démarches Essentielles* (DINUM), *Bilancio Sociale INPS*, *Government Digital Service (UK)*, *Wikimedia Foundation*, rapporti annuali delle istituzioni/ONG e stime di riferimento.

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
