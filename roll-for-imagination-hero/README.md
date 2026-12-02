# Roll for Imagination — Hero "La Campagna dei Sei Campioni"

Hero a 8 layer con parallasse al mouse, titolo oro dinamico (WebGL), candele con fumo e scintille. Sito statico: nessuna build, nessuna dipendenza.

## Avvio in locale
```bash
python3 -m http.server 8000   # poi apri http://localhost:8000
```

## Struttura
| Percorso | Contenuto |
|---|---|
| `index.html` | Tutta la hero: CSS, markup, JS (parallasse, scintille/fumo, titolo WebGL, menu mobile) |
| `assets/01…08-*.webp` | I 8 layer (cielo, luna, nuvole, montagne, città, d20, campioni, primo piano), WebP q80 ritagliati al bbox |
| `assets/title.webp`, `assets/title-n.webp` | Titolo dorato (albedo con alpha) + mappa normale derivata |
| `fonts/` | Cinzel, Cinzel Decorative, Cormorant Garamond (woff2 locali) |
| `source/layers-originali/` | Layer prima della ricompressione (qualità alta, per futuro upscale) |
| `source/titolo/` | PNG del titolo generato in ChatGPT e versione ritagliata |
| `tools/make_title.py` | Da PNG del titolo → `title.webp` + `title-n.webp` (ritaglio + mappa normale) |
| `tools/screenshot.py` | Screenshot Playwright a più viewport/posizioni del mouse |

## Dove si regola cosa (tutto in `index.html`)
- **Parallasse**: attributo `data-amp` (px di spostamento a mouse all'estremo) e `data-s` (scala di overscan) su ogni `.layer`. Oggi i livelli arretrati si muovono di più: cielo 70, nuvole 58, luna 50, montagne 42, città 32, d20 22, campioni 13, primo piano 7. Il livello `#l-lights` (luci/scintille) segue il primo piano.
- **Fascia scura sotto titolo e card**: `.grade.c` con maschera orizzontale che svanisce prima di candele e lanterna; le luci stanno sopra, in `#l-lights`.
- **Candele**: array `WICK` (posizioni stoppino/punta fiamma, frequenza scintille, altezza fumo). Scintille rare, ogni tanto una "alta" e lenta (`hi`); fumo come nastro continuo (`ribbon`); polvere solo nell'alone delle luci.
- **Titolo oro**: shader nel blocco `initTitle`. Riflesso lineare a deriva lenta sempre attivo (si attenua mentre il mouse si muove); il cursore è una luce puntiforme con scia (`uP`, `uTr`). Intensità/raggio: `.34` (raggio) e i coefficienti in `pl()`.
- **Mobile**: media query `(max-width:819px),(max-aspect-ratio:9/10)`: ritaglio centrale dell'arte, titolo a larghezza fluida, card 2/3 colonne, menu hamburger.
- **Reduced motion**: scintille, deriva e parallasse disattivati.

## Rigenerare il titolo
```bash
python3 tools/make_title.py            # usa source/titolo/titolo-chatgpt-originale.png
python3 tools/make_title.py nuovo.png  # oppure un nuovo PNG con alpha
```
Richiede Pillow, numpy, scipy.

## Flusso asset (ChatGPT)
Tutte le immagini del progetto vanno generate nella stessa chat ChatGPT ("Layer cielo notturno"), con il mockup originale come riferimento 1:1 e PNG trasparente. Poi: ritaglio al bbox alpha → WebP → `assets/`.

## Stato e idee aperte
- Layer a 1672×941 (nessun upscale per ora).
- Card e icone sono in codice (non identiche al mockup); logo "&" tipografico.
- Da fare: integrazione nel sito completo, eventuale upscale 2×, versione verticale dedicata più spinta.

## Card centrali (cornice oro riflettente)

- Grafica generata con ChatGPT Image 2 (cornice + sheet icone) in `source/pulsanti/`.
- `tools/make_cards.py` ritaglia la cornice, ricava la normal map (`card-frame-n.webp`) e divide le icone in `assets/icon-1..6.webp`.
- `initCards()` in `index.html`: shader WebGL con campionamento 9-slice (angoli mai deformati), luce puntuale che segue il cursore con scia, sweep di riflesso a riposo e boost in hover. Senza WebGL resta la cornice statica via `border-image`.

## Logo nella nav

- Simbolo "&" generato in ChatGPT (`source/pulsanti/logo-simbolo-chatgpt-originale.png`), elaborato da `tools/make_logo.py` in `assets/logo-amp.webp` + `logo-amp-n.webp`.
- Usa lo stesso shader delle card (`initMetal`, modalità UV semplice): stessa luce del cursore, scia e sweep. Senza WebGL resta l'immagine statica.

## Cornice della barra menu

- Angolo generato in ChatGPT (`source/pulsanti/cornice-pagina-angolo-chatgpt-originale.png`), elaborato da `tools/make_page_frame.py` in `assets/frame-corner.webp` e `frame-edge-h.webp` (bordo a tile speculare, senza giunture).
- In pagina (`.pf`): 4 angoli specchiati + 2 bordi orizzontali ripetuti attorno alla sola barra del menu; tutto scalato da `--m` (px CSS per px texture): desktop `.0825px * --u`, mobile `.07px` (barra fissa in alto).
- `drawFrame()` disegna solo lo sfondo scuro della barra.
