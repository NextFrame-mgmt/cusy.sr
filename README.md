# CUSY

Sito statico della sartoria artigianale di Rosolini. La versione si apre direttamente da `index.html` oppure tramite un server locale.

## Anteprima locale

Con Python installato, dalla cartella del progetto eseguire `python -m http.server 8000` e aprire `http://localhost:8000`.

## Catalogo e contenuti

Servizi, lavori, passaggi e domande frequenti sono definiti in `js/cusy.js`. Dopo averli modificati, eseguire `node tools/prerender.cjs` per aggiornare anche il contenuto HTML disponibile ai motori di ricerca e senza JavaScript. Il comando richiede Node.js e non installa dipendenze.

Gli stili di base sono in `css/cusy.css`, con gli aggiornamenti di impaginazione in `css/relancio.css`. Le immagini e i video sono in `media/`.

## Catalogo, SEO e pubblicazione

1. Modificare i contenuti in `js/cusy.js`.
2. Eseguire `node tools/prerender.cjs` e `node tools/genera-sito.cjs` per aggiornare homepage, schede, categorie, sitemap e robots.
3. Eseguire `node tools/test.cjs` per compilare e verificare i collegamenti della versione distribuibile.
4. `node tools/build.cjs` genera `dist/`, la directory pubblicata da Netlify. I file multimediali non utilizzati restano nel repository e non vengono copiati nella build.

`site.config.json` contiene l’indirizzo canonico di partenza. In produzione Netlify usa il suo URL del progetto oppure `SITE_URL` se impostato. Le build di anteprima hanno direttive di non indicizzazione. I caratteri sono serviti localmente e le licenze sono in `css/OFL-*.txt`.

Le guide operative sono in `GUIDA-LANCIO.md`, `GUIDA-WHATSAPP.md`, `PIANO-EDITORIALE.md` e `BOZZE-INFORMATIVE.md`. Il foglio `KPI.csv` è per il monitoraggio manuale.

## Prima della pubblicazione

- Verificare con la titolare prezzi, tempi, spedizione, recapito WhatsApp e disponibilità dei prodotti.
- Verificare le informazioni sulla sicurezza e sulla destinazione d’uso della culla prima di pubblicare eventuali indicazioni d’uso.
- Completare i dati dell’attività e i testi applicabili su privacy, condizioni di vendita e recesso con chi ne cura gli adempimenti.
- Confermare l’indirizzo di pubblicazione e aggiornare URL canonico e metadati social se cambia.
- Controllare il sito su telefono e desktop e provare i collegamenti WhatsApp prima di unire il ramo.
