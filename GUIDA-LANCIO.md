# Lancio CUSY

## Prima della pubblicazione

1. Verificare con la titolare catalogo, prezzi, tempi, condizioni di pagamento e spedizione, recapiti e disponibilità.
2. Completare i dati identificativi e far verificare informative, condizioni di vendita, recesso, garanzia e informazioni sui prodotti. Vedere BOZZE-INFORMATIVE.md.
3. Raccogliere eventuali recensioni autentiche e autorizzazioni per le foto dei clienti. Pubblicarle solo dopo verifica.
4. Verificare la destinazione d’uso e la sicurezza della culla. Evitare promesse sul sonno infantile prive di documentazione.
5. Testare navigazione, leggibilità, tastiera e collegamenti WhatsApp su iPhone e Android. Il collaudo su dispositivi fisici resta da fare.

## Hosting

Netlify è predisposto tramite netlify.toml. Collegare il repository al progetto Netlify e impostare come comando di build `node tools/build.cjs` e directory di pubblicazione `dist`. Il piano gratuito ha limiti di utilizzo e può sospendere il sito al loro superamento. Verificare il piano prima di attivare il servizio.

Usare l’indirizzo tecnico Netlify senza acquistare un dominio. In produzione la build usa l’URL del progetto fornito da Netlify. È possibile impostare SITE_URL con l’URL HTTPS definitivo. Le anteprime di ramo e PR sono configurate come non indicizzabili.

Prima di collegare Netlify a GitHub, verificare i permessi richiesti e limitare l’accesso al repository. Controllare l’anteprima della PR. Pubblicare solo dopo l’approvazione della titolare. La precedente pubblicazione resta disponibile fino alla decisione sul passaggio.

GitHub Pages dichiara limiti per l’hosting gratuito di siti diretti a facilitare transazioni commerciali. Riferimento · https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

Netlify · https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/

## Google e canali social

Verificare la proprietà dell’URL definitivo in Google Search Console, inviare sitemap.xml e controllare l’indicizzazione. La verifica richiede l’account autorizzato. https://support.google.com/webmasters/answer/9008080

Google Business Profile è da valutare solo se CUSY incontra i clienti di persona negli orari dichiarati. Verificare prima l’idoneità. https://support.google.com/business/answer/13763036

Preparare Instagram e Pinterest con il piano editoriale. Configurare WhatsApp Business con le risposte rapide della guida dedicata.

## Prime cinque settimane

Registrare ogni settimana visite, clic WhatsApp se disponibili, richieste, ordini e valore medio nel file KPI.csv. Contare manualmente richieste e ordini senza inserire dati personali. I clic non equivalgono agli ordini. Search Console misura le visite da Google tramite i clic nei risultati.

Valutare strumenti di analisi solo dopo aver definito finalità, informativa e consenso applicabile. Nessun tracciamento di marketing è attivo nel codice.
