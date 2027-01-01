# CUSY

Sito statico della sartoria artigianale di Rosolini. La versione si apre direttamente da `index.html` oppure tramite un server locale.

## Anteprima locale

Con Python installato, dalla cartella del progetto eseguire `python -m http.server 8000` e aprire `http://localhost:8000`.

## Catalogo e contenuti

Servizi, lavori, passaggi e domande frequenti sono definiti in `js/cusy.js`. Dopo averli modificati, eseguire `node tools/prerender.cjs` per aggiornare anche il contenuto HTML disponibile ai motori di ricerca e senza JavaScript. Il comando richiede Node.js e non installa dipendenze.

Gli stili di base sono in `css/cusy.css`, con gli aggiornamenti di impaginazione in `css/relancio.css`. Le immagini e i video sono in `media/`.

## Prima della pubblicazione

- Verificare con la titolare prezzi, tempi, spedizione, recapito WhatsApp e disponibilità dei prodotti.
- Verificare le informazioni sulla sicurezza e sulla destinazione d’uso della culla prima di pubblicare eventuali indicazioni d’uso.
- Completare i dati dell’attività e i testi applicabili su privacy, condizioni di vendita e recesso con chi ne cura gli adempimenti.
- Confermare l’indirizzo di pubblicazione e aggiornare URL canonico e metadati social se cambia.
- Controllare il sito su telefono e desktop e provare i collegamenti WhatsApp prima di unire il ramo.
