<div align="center">

<img src=".github/readme/icon.png" width="128" height="128" alt="Icona di ClassicLSX">

# ClassicLSX

**Schermate di blocco classiche e Liquid Glass per ogni iPhone, applicate in automatico con lo Shortcut ClassicLSX.**

[![Apri ClassicLSX](https://img.shields.io/badge/Apri_ClassicLSX-000000?style=for-the-badge&logo=safari&logoColor=white)](https://iamgasgass.github.io/classicLSX/)
[![Get the Shortcut](https://img.shields.io/badge/Get_the_Shortcut-3C3C3C?style=for-the-badge&logo=apple&logoColor=white)](https://www.icloud.com/shortcuts/b69ddc312ba242a7a499c81ffc9c6364)

![Platform](https://img.shields.io/badge/platform-iOS-000000?style=flat-square&logo=apple&logoColor=white)
![iOS](https://img.shields.io/badge/iOS-18%2B-000000?style=flat-square&logo=ios&logoColor=white)
![Device](https://img.shields.io/badge/device-iPhone-555555?style=flat-square&logo=apple&logoColor=white)
![Shortcuts](https://img.shields.io/badge/Apple_Shortcuts-ClassicLSX_2.2.3-3C3C3C?style=flat-square&logo=apple&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-installabile-5A0FC8?style=flat-square&logo=pwa&logoColor=white)
![Offline](https://img.shields.io/badge/offline-s%C3%AC-2E7D32?style=flat-square)

![React](https://img.shields.io/badge/React-19.3-149ECA?style=flat-square&logo=react&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-CA4245?style=flat-square&logo=reactrouter&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/build-Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Workbox](https://img.shields.io/badge/service_worker-Workbox_window-FF6F00?style=flat-square)
![GitHub Pages](https://img.shields.io/badge/hosting-GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)
![Self-hosted](https://img.shields.io/badge/servizi_esterni-0-2E7D32?style=flat-square)

</div>

---

## Indice

- [Schermate](#schermate)
- [Cos'è](#cosè)
- [Funzioni](#funzioni)
- [Lo Shortcut ClassicLSX](#lo-shortcut-classiclsx)
- [iPhone supportati](#iphone-supportati)
- [Raccolte di sfondi](#raccolte-di-sfondi)
- [Installazione su iPhone](#installazione-su-iphone)
- [Pubblicazione con GitHub Pages](#pubblicazione-con-github-pages)
- [Prova in locale](#prova-in-locale)
- [Struttura della repo](#struttura-della-repo)
- [Limiti](#limiti)
- [Crediti](#crediti)

---

## Schermate

<div align="center">

| Editor | Look | Glass | Sfondi | ClassicLSX 0.2.3 |
|:---:|:---:|:---:|:---:|:---:|
| <img src=".github/readme/editor.png" width="160" alt="Editor"> | <img src=".github/readme/looks.png" width="160" alt="Scelta del look"> | <img src=".github/readme/glass.png" width="160" alt="Regolazioni Glass"> | <img src=".github/readme/wallpaper.png" width="160" alt="Sfondo dalla raccolta Seasons & events"> | <img src=".github/readme/legacy.png" width="160" alt="ClassicLSX 0.2.3"> |

</div>

## Cos'è

ClassicLSX è un'app web che crea schermate di blocco in stile classico o Liquid Glass per iPhone. Si regola tutto nell'anteprima: look, vetro, posizione delle fasce, sfondo. Poi lo **Shortcut ClassicLSX** applica il risultato all'iPhone, anche in automatico.

Tutto quello che serve all'app e allo Shortcut sta in questa repo: codice, stili, font, icone, raccolte di sfondi, configurazione e service worker. Né il sito né lo Shortcut chiamano server di altri.

## Funzioni

### Strumenti dell'editor

| Pulsante | Strumento | Cosa fa |
|:---:|---|---|
| 🖌️ | **Look** | Sceglie il look: *Classic*, *Clear*, *Dock*, *Liquid Glass*, *Glass dock*. Per ogni parte (fascia dell'orologio, riga dei widget, dock) imposta *Classic*, *Glass* o *Off*, e decide se i widget stanno sotto l'orologio o sopra il dock. |
| 💧 | **Glass** | Regola il vetro: Frost, Refraction, Bezel, Rim, Brightness, Tint, colore e intensità del colore, bordo. |
| 📏 | **Layout** | Sposta di qualche punto la fascia dell'orologio, la riga dei widget e il dock, per allinearli all'iPhone. |
| 🖼️ | **Wallpaper** | Sceglie lo sfondo dell'anteprima e quello che userà lo Shortcut: le raccolte, una tua foto, My Walls, un album di Foto, la luna di stanotte, un blend. |
| ▶️ | **Shortcut** | Scarica lo Shortcut, salva le impostazioni sull'iPhone e avvia ClassicLSX. |
| 🎚️ | **Sliders** | Tinta, opacità e sfocatura della parte selezionata. |
| 🔍 | **Look closer** | Ingrandisce l'anteprima. |

### Menu ⚙️

**Save Image** (immagine a piena risoluzione) · **Save to My Walls** · **Set Wallpaper** (Home, Lock o entrambe) · **Save to iPhone** · **Run ClassicLSX** · **Shortcut setup** · **ClassicLSX settings** · **Old ClassicLSX (0.2.3)**

### Altro

- **App installabile (PWA):** da Safari, Condividi → Aggiungi alla schermata Home. Si apre a schermo intero con l'icona di ClassicLSX.
- **Offline:** dopo la prima visita l'app si apre anche senza connessione. Gli sfondi delle raccolte restano in cache man mano che li usi.
- **ClassicLSX 0.2.3:** la pagina del vecchio Shortcut, ancora disponibile per chi lo usa (iOS 16.2+).
- **iOS più vecchi:** sotto iOS 18 compare la pagina con gli Shortcut per iOS 15 e 16, con l'opzione "Open the app anyway".

## Lo Shortcut ClassicLSX

Lo Shortcut riceve i comandi dell'app (`$CLASSIC$…`, `$CLASSICSET$…`, `$CLASSICCONFIG$…`, `$WALLS$SET$…`), disegna il look sopra lo sfondo e lo imposta. Con un tocco sull'icona, o da un'automazione, esegue ClassicLSX con le ultime impostazioni.

- **Configurazione:** la scarica da [`shortcut/`](shortcut) (`version.json`, `core.json`, `classiclsx.json`). Ricontrolla ogni ora e a ogni salvataggio dall'app, e riscarica solo le parti cambiate.
- **Sfondi:** li scarica da [`s3/`](s3) e [`assets/`](assets). Per *Seasons & events* calcola la stagione dalla data, con le stesse date dell'app.
- **File sull'iPhone:** in *Sul mio iPhone › ClassicLSX/* (impostazioni, cache, My Walls).
- **Ritorno all'app:** dopo un salvataggio riapre `webapp://iamgasgass.github.io/classicLSX/app/classicLSX/`.

## iPhone supportati

| Gruppo | Modelli |
|---|---|
| Home button | iPhone SE (2nd / 3rd gen) |
| Notch | iPhone 11 · iPhone 11 Pro · iPhone 11 Pro Max · iPhone 12 mini / 13 mini · iPhone 12 / 13 / 14 / 16e / 17e · iPhone 12 Pro Max / 13 Pro Max / 14 Plus |
| Dynamic Island | iPhone 14 Pro / 15 / 15 Pro / 16 · iPhone 14 Pro Max / 15 Plus / 15 Pro Max / 16 Plus · iPhone 16 Pro / 17 / 17 Pro / 18 / 18 Pro · iPhone 16 Pro Max / 17 Pro Max / 18 Pro Max · iPhone Air |

## Raccolte di sfondi

Tutte le foto sono in [`s3/`](s3), nella repo.

| Raccolta | Foto | Note |
|---|---:|---|
| Featured | 172 | |
| Weather | 573 | per condizione meteo, di giorno, di notte, all'alba e al tramonto |
| Seasons & events | 261 | la stagione si sceglie dalla data |
| ├ Christmas | 48 | 1–26 dicembre |
| ├ New Year's | 39 | 27 dicembre – 2 gennaio |
| ├ Winter | 55 | 3 gennaio – fine febbraio |
| ├ Spring | 21 | marzo – maggio |
| ├ Summer | 41 | giugno – agosto |
| └ Autumn | 57 | settembre – novembre |
| Spring · Summer · Autumn · Winter | | anche selezionabili una per una |
| Gradient blurs | 52 | |
| Galaxies | 6 | |
| Tonight's moon | 106 | otto fasi lunari |
| Default wallpaper | 1 | [`assets/wallpapers/`](assets/wallpapers) |
| Blend | 33 stili | maschere in [`assets/wall-blender/styles/`](assets/wall-blender/styles) |

L'app sceglie una foto diversa per ogni giorno.

## Installazione su iPhone

1. Apri **https://iamgasgass.github.io/classicLSX/** in Safari.
2. Tocca **Condividi → Aggiungi alla schermata Home**.
3. Nell'app, tocca **Shortcut → Get the Shortcut** e aggiungi lo Shortcut ClassicLSX.
4. Crea il tuo look, poi tocca **⚙️ → Set Wallpaper** oppure **Save to iPhone**.

> [!NOTE]
> L'app è pensata per **iOS 18 o successivi**.

## Pubblicazione con GitHub Pages

Il sito è pronto da pubblicare così com'è, senza nessuna build.

1. **Settings → Pages** della repo.
2. **Source:** *Deploy from a branch*.
3. **Branch:** `main`, cartella **`/ (root)`**, poi **Save**.

Dopo un paio di minuti il sito è su `https://iamgasgass.github.io/classicLSX/`.

> [!IMPORTANT]
> Il sito e lo Shortcut si aspettano di stare sotto **`/classicLSX/`**, quindi la repo deve chiamarsi `classicLSX`. Con un altro nome o un dominio personalizzato i percorsi vanno rigenerati.

> [!WARNING]
> GitHub Pages su una repo **privata** richiede un piano a pagamento. Il sito pubblicato è comunque **visibile a chiunque**.

## Prova in locale

```bash
# dalla cartella della repo
mkdir -p /tmp/site && ln -sfn "$PWD" /tmp/site/classicLSX
python3 -m http.server 8080 --directory /tmp/site
# apri http://localhost:8080/classicLSX/
```

## Struttura della repo

```text
classicLSX/
├── index.html               apre l'editor
├── 404.html                 ogni altro indirizzo riporta all'editor
├── app/classicLSX/          una pagina per ogni indirizzo dell'app
│   ├── index.html           editor (anche editor/)
│   ├── legacy/index.html    ClassicLSX 0.2.3 (anche settings.html, themes.html, app.html)
│   └── …
├── assets/                  JS e CSS (136 file), font, icone, encoder WebP, maschere Blend
├── manifests/
│   └── classiclsx.webmanifest  app installabile "ClassicLSX"
├── sw.js                    service worker: app offline e cache degli sfondi
├── classiclsxhub/core.json  configurazione dell'app (raccolte, iPhone, impostazioni predefinite)
├── shortcut/                configurazione dello Shortcut ClassicLSX
├── api/seasonal/            Seasons & events, un file per stagione
├── s3/                      raccolte di sfondi
└── .github/readme/          icona e schermate di questo README
```

## Limiti

> [!CAUTION]
> **Lo Shortcut** si installa da iCloud (Apple): lo aprono "Get the Shortcut", "Run ClassicLSX", "Save to iPhone" e "Set Wallpaper". Il resto (configurazione e sfondi) lo scarica da questo sito.

Senza un server non ci sono la sincronizzazione di My Walls tra dispositivi, il controllo "lo Shortcut ha girato" e le statistiche d'uso.

## Crediti

- **Foto delle raccolte:** dai rispettivi autori (molte da Unsplash e Pexels, come indicano i nomi dei file).
- **Badge:** [Shields.io](https://shields.io) e [Simple Icons](https://simpleicons.org).
