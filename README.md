<p align="center">
  <img src="./img/icon.svg" width="110" height="110" alt="Logo Green Byte" />
</p>

<h1 align="center">🌿 Green Byte — Byte Verde / Octet Vert</h1>

<p align="center">
  Osservatorio sulla sobrietà digitale e simulatore cittadino d'impronta carbonio (ADEME / EcoIndex), 100% statico, trilingue (IT/FR/EN) e PWA.<br />
  <em>Observatoire de sobriété numérique et simulateur citoyen d'empreinte carbone (ADEME / EcoIndex), 100 % statique, trilingue (IT/FR/EN) et PWA.</em><br />
  <em>Digital sobriety observatory and citizen carbon footprint simulator (ADEME / EcoIndex), 100% static, trilingual (IT/FR/EN), and PWA.</em>
</p>

<p align="center">
  <a href="https://gvincenzi.github.io/green-byte/" target="_blank">
    <strong>🌐 Accedi al sito / Accéder au site / Open the app: gvincenzi.github.io/green-byte</strong>
  </a>
</p>

---

Progetto civico indipendente e non ufficiale, progettato secondo i principi dell'**ecodesign web** (zero framework, zero font esterni, zero cookie, zero tracciamento, budget `< 180 Ko` / Classe A). Tutti i calcoli avvengono lato client tramite dataset locali Open Data e **`localStorage`** per salvare esclusivamente le preferenze dell'utente (lingua e parametri del simulatore).

*Projet civique indépendant et non officiel, conçu selon les principes de l'**écoconception web** (zéro framework, zéro police externe, zéro cookie, zéro traçage, budget `< 180 Ko` / Classe A). Tous les calculs s'effectuent côté client via des jeux de données Open Data locaux et le **`localStorage`** pour mémoriser uniquement les préférences utilisateur (langue et réglages du simulateur).*

*Independent, unofficial civic project built following **web ecodesign** principles (zero frameworks, zero external fonts, zero cookies, zero tracking, `< 180 KB` / Class A budget). All calculations run client-side using local Open Data datasets and **`localStorage`** solely to remember user preferences (language and simulator settings).*

---

## ✨ Funzionalità principali / Fonctionnalités principales / Key Features

### 🇮🇹 Italiano
- **0. Home Storytelling (Bento Grid)** : panoramica immediata dei 4 strumenti con KPI chiave e ricevuta di eco-design in tempo reale (`< 180 Ko`, `0 cookie`, `100% Open Data`).
- **1. Osservatorio Istituzionale, Sociale & Benchmark** :
  - Monitoraggio settimanale automatizzato di portali pubblici (FR/IT/UE), associazioni sociali (*Emmaüs France*, *Secours Populaire Français*, *Emergency*, *Caritas Italiana*, *MSF*), riferimenti internazionali di sobrietà (*GOV.UK*, *Low-tech Magazine*, *Wikipedia*) e casi studio open source (*PoC*).
  - Filtri istantanei per **Paese** e **Categoria**, layout responsive a card su mobile (`< 768px`) ed esportazione diretta dei dati filtrati in **CSV** e **JSON**.
  - **Calcolatore « Effetto Scala »** : confronta l'impatto attuale di un sito con lo scenario ottimizzato in **Classe A (180 Ko, ~1,20 gCO₂e/visita)** su traffico annuo regolabile (`100k`–`500M` visite/anno), calcolando CO₂e risparmiata, terabyte di rete risparmiati e 3 equivalenze ADEME con palette colori A–G.
- **2. Simulatore Cittadino (due strumenti separati)** :
  - **A. Confronto singola riunione (Online vs Bar)** : confronta chiamate leggere WebRTC/P2P (solo audio o video), videoconferenze cloud SD/HD e l'incontro dal vivo al bar (caffè espresso + tragitto a piedi/bici, trasporto pubblico o auto) su una singola riunione da 30 minuti, con callout divulgativo e nota metodologica espandibile (`<details>`).
  - **B. Bilancio annuale (3 Profili Tipo)** : confronta tre profili scientifici selezionabili — **Sobrio** (`65 kgCO₂e/anno`), **Medio** (`157 kgCO₂e/anno`) e **Intensivo** (`584 kgCO₂e/anno`) — visualizzando tramite barra impilata CSS la ripartizione tra **fabbricazione dispositivi** e **usi quotidiani/rete**, oltre alle equivalenze ADEME.
- **3. Il Paradosso della Stanza** :
  - Mappa vettoriale SVG interattiva che mostra il percorso fisico reale (hub IXP, cavi sottomarini atlantici, data center UE/USA vs condivisione locale Bluetooth/Wi-Fi Direct) e il contesto termico dei data center attraversati per un messaggio o file inviato a una persona distante **2 metri** nella stessa stanza.
- **4. Data Heat Islands (Impatto Termico)** :
  - Mappa radiale interattiva basata sullo studio satellitare NASA/Cambridge (2004–2024 su >6.000 impianti) che illustra l'effetto isola di calore superficiale del suolo (LST) attorno ai data center (`+2,07 °C` medi, picchi fino a `+9,1 °C`, propagazione fino a `10 km` e `343 M` residenti esposti).
- **Esperienza Mobile, PWA, Condivisione & Tema** : supporto nativo chiaro/scuro (`prefers-color-scheme`), bottom bar PWA su mobile, menu di condivisione contestuale e installazione PWA (`manifest.json`).

### 🇫🇷 Français
- **0. Accueil Storytelling (Bento Grid)** : vue d'ensemble des 4 outils avec indicateurs clés et reçu d'écoconception en temps réel (`< 180 Ko`, `0 cookie`, `100 % Open Data`).
- **1. Observatoire Institutionnel, Social & Références** :
  - Suivi hebdomadaire automatisé des portails publics (FR/IT/UE), d'associations sociales (*Emmaüs France*, *Secours Populaire Français*, *Emergency*, *Caritas Italiana*, *MSF*), de références internationales de sobriété (*GOV.UK*, *Low-tech Magazine*, *Wikipedia*) et d'études de cas open source (*PoC*).
  - Filtres instantanés par **Pays** et **Catégorie**, affichage responsive en cartes sur mobile (`< 768px`) et export direct des données filtrées en **CSV** et **JSON**.
  - **Calculateur « Effet d'Échelle »** : compare l'impact actuel d'un site au scénario optimisé en **Classe A (180 Ko, ~1,20 gCO₂e/visite)** sur un trafic annuel ajustable (`100k`–`500M` visites/an), avec économies de CO₂e, téraoctets réseau et 3 équivalences ADEME avec palette A–G.
- **2. Simulateur Citoyen (deux outils distincts)** :
  - **A. Comparatif par réunion (En ligne vs Bar)** : compare appels légers WebRTC/P2P (audio seul ou vidéo), visioconférences cloud SD/HD et rencontre au bar (café + trajet à pied/vélo, transport public ou voiture) sur une réunion de 30 minutes, avec encadré pédagogique et note méthodologique dépliable (`<details>`).
  - **B. Bilan annuel (3 Profils Types)** : compare trois profils scientifiques sélectionnables — **Sobre** (`65 kgCO₂e/an`), **Moyen** (`157 kgCO₂e/an`) et **Intensif** (`584 kgCO₂e/an`) — avec barre empilée en CSS pur illustrant la part **fabrication des appareils** vs **usages quotidiens et réseau**, ainsi que les équivalences ADEME.
- **3. Le Paradoxe de la Pièce** :
  - Carte vectorielle SVG interactive illustrant le trajet physique réel (hub IXP, câbles sous-marins atlantiques, data centers UE/USA vs partage local Bluetooth/Wi-Fi Direct) et le contexte thermique des data centers traversés pour un message envoyé à **2 mètres** dans la même pièce.
- **4. Data Heat Islands (Impact Thermique)** :
  - Carte radiale interactive basée sur l'étude satellitaire NASA/Cambridge (2004–2024, >6 000 sites) illustrant l'effet d'îlot de chaleur de surface (LST) autour des data centers (`+2,07 °C` en moyenne, pics jusqu'à `+9,1 °C`, propagation jusqu'à `10 km` et `343 M` habitants concernés).
- **Expérience Mobile, PWA, Partage & Thème** : thème clair/sombre natif (`prefers-color-scheme`), barre de navigation inférieure sur mobile, menu de partage contextuel et installation PWA (`manifest.json`).

### 🇬🇧 English
- **0. Storytelling Home (Bento Grid)**: immediate overview of all 4 interactive tools with key KPIs and a live ecodesign receipt (`< 180 KB`, `0 cookies`, `100% Open Data`).
- **1. Institutional, Social & Benchmark Observatory**:
  - Automated weekly monitoring of public portals (FR/IT/EU), social nonprofits (*Emmaüs France*, *Secours Populaire Français*, *Emergency*, *Caritas Italiana*, *MSF*), international sobriety benchmarks (*GOV.UK*, *Low-tech Magazine*, *Wikipedia*), and open-source case studies (*PoC*).
  - Instant **Country** and **Category** pill filters, responsive mobile card layout (`< 768px`), and one-click **CSV** / **JSON** export.
  - **"Scale Effect" Calculator**: compares a site's current footprint against a **Class A (180 KB, ~1.20 gCO₂e/visit)** target over adjustable annual traffic (`100k`–`500M` visits/year), showing CO₂e saved, network terabytes saved, and 3 ADEME equivalences with A–G color grading.
- **2. Citizen Simulator (two independent tools)**:
  - **A. Single meeting comparison (Online vs Bar)**: compares lightweight WebRTC/P2P calls (audio-only or video), cloud SD/HD video conferencing, and meeting at a local bar (espresso + walking/cycling, public transit, or car) for a 30-minute meeting, with an educational callout and expandable methodology note (`<details>`).
  - **B. Annual balance (3 Usage Profiles)**: compares three selectable scientific profiles — **Frugal** (`65 kgCO₂e/yr`), **Average** (`157 kgCO₂e/yr`), and **Intensive** (`584 kgCO₂e/yr`) — with a pure-CSS stacked bar showing **device manufacturing** vs **daily usage & network**, plus ADEME equivalences.
- **3. The Room Paradox**:
  - Interactive SVG geo-schematic map showing the real physical path (IXP hubs, transatlantic submarine cables, EU/US data centers vs local Bluetooth/Wi-Fi Direct sharing) and data center thermal context for a message or file sent **2 meters** across the same room.
- **4. Data Heat Islands (Thermal Impact)**:
  - Interactive radial map based on the NASA/Cambridge satellite study (2004–2024, >6,000 facilities) illustrating Land Surface Temperature (LST) heat islands around data centers (`+2.07 °C` average, peaks up to `+9.1 °C`, propagation up to `10 km`, and `343M` exposed residents).
- **Mobile Experience, PWA, Sharing & Theme**: native light/dark mode (`prefers-color-scheme`), mobile bottom navigation bar, contextual share menu, and PWA installability (`manifest.json`).

---

## 🛠️ Stack tecnico / Stack technique / Tech Stack

- **HTML5** semantico, SVG inline, `<details>` nativi & **PWA** (`manifest.json`)
- **CSS3 moderno** (Variabili CSS, Grid/Flexbox, `prefers-color-scheme`, grafici a barre in CSS puro)
- **JavaScript Vanilla (ES6+)** — zero dipendenze, zero framework, Classe A (`< 180 Ko`)
- **Archiviazione client** : `localStorage` esclusivamente per lingua e preferenze del simulatore
- **Audit Open Data automatizzato** : Python + Playwright (`scripts/audit.py`) via GitHub Actions ogni domenica (`weekly-audit.yml`) e deploy continuo su GitHub Pages (`deploy.yml`)

### Struttura del progetto / Structure du projet / Project Structure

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
│   ├── i18n.js              # Dizionario completo trilingue (IT / FR / EN)
│   └── app.js               # Osservatorio, Effetto Scala, Simulatore, Paradosso Stanza, Heat Islands & export
├── data/
│   ├── institutions.json    # Dataset Open Data (metriche tecniche, traffico e fonti)
│   └── targets.json         # Lista URL target per il monitoraggio settimanale
├── scripts/
│   └── audit.py             # Script Python (ecoindex-cli / Playwright) per aggiornamento dati
├── LICENSE                  # Licenza MIT
└── README.md                # Documentazione trilingue
```

---

## 📊 Fonti dei dati e Metodologia / Sources & Methodology

- **EcoIndex (GreenIT.fr)** : punteggio `0–100` (classi `A–G`) calcolato su peso della pagina (Ko), numero di richieste HTTP e nodi DOM.
- **Base Empreinte® (ADEME) & ISPRA** :
  - Auto termica : `~200 gCO₂e/km` (trasporto pubblico urbano : `~15 gCO₂e/km`, treno alta velocità TGV : `~2 gCO₂e/km`)
  - Volo Roma–Parigi A/R : `~340 kgCO₂e` (~2 200 km)
  - Bottiglia PET (1,5 L) : `~160 gCO₂e`
  - Caffè espresso al bar : `~35 gCO₂e`
  - Riunione online 30 min (per partecipante) : Audio WebRTC/P2P `~6,7 gCO₂e`, Video WebRTC/P2P `~18,3 gCO₂e`, Videoconferenza SD `~19,7 gCO₂e`, HD `~48,3 gCO₂e`
  - Profili annuali tipo (hardware ammortizzato sugli anni di utilizzo + rete/usi quotidiani) : Sobrio `65 kgCO₂e`, Medio `157 kgCO₂e`, Intensivo `584 kgCO₂e`
- **Data Heat Islands** : Marinoni et al., 2026 — University of Cambridge ([arXiv:2603.20897](https://arxiv.org/abs/2603.20897)), analisi satellitare NASA LST su >6.000 data center extraurbani (2004–2024).
- **Fonti di traffico** : *Observatoire Vos Démarches Essentielles* (DINUM), *Bilancio Sociale INPS*, *Government Digital Service (UK)*, *Wikimedia Foundation*, rapporti annuali delle istituzioni/ONG e stime di riferimento.

---

## 🚀 Avvio in locale / Run Locally

Poiché l'app carica `data/institutions.json` tramite `fetch()`, deve essere servita tramite un server HTTP locale (l'apertura diretta via `file://` è bloccata dai browser).

```bash
# Clona il repository / Cloner le dépôt / Clone the repository
git clone https://github.com/gvincenzi/green-byte.git
cd green-byte

# Avvia un server locale / Lancer un serveur local / Start a local server:
python3 -m http.server 8000
# oppure / ou / or:
npx serve .
```

Apri poi `http://localhost:8000` nel browser.

---

## 👤 Autore / Auteur / Author

[**Giuseppe Vincenzi**](https://gvincenzi.github.io/)

---

## 📄 Licenza / Licence / License

Questo progetto è distribuito sotto licenza **MIT**. Consulta il file [LICENSE](./LICENSE) per maggiori informazioni.  
*Ce projet est distribué sous licence **MIT**. Voir le fichier [LICENSE](./LICENSE) pour plus d'informations.*  
*This project is licensed under the **MIT** License. See [LICENSE](./LICENSE) for details.*
