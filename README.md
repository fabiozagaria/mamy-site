# Mamy Site · Filo di casa

## English overview

Filo di casa is a responsive React site for crochet and handmade crafts. Browse the gallery, filter by category, and open individual creations.

[Visit Filo di casa](https://filo-di-casa.fabiozagaria.chatgpt.site/) · [Local setup](#avviare-il-progetto)

Prima versione di un diario creativo dedicato a mamma, all’uncinetto e alle cose fatte a mano. Il nome **Filo di casa**, i testi e le immagini sono provvisori, da rivedere insieme a lei.

**Sito pubblico:** https://filo-di-casa.fabiozagaria.chatgpt.site

**Versione iniziale recuperabile:** tag `v0.1.0`.

## Tecnologia

React 19 + Vite, Radix UI Dialog per i dettagli accessibili e Lucide per le icone. CSS personalizzato con impaginazione responsive. Immagini WebP e font ospitati nel progetto, con le relative licenze in `public/fonts/`.

La pagina comprende presentazione, galleria con filtri, dettagli ingrandibili, racconto personale e spazio per Instagram. Non include carrello, prezzi, ordini, account o servizi di analisi.

## Avviare il progetto

Usare Node.js 22 LTS o successivo compatibile con Vite 7.

```sh
git clone https://github.com/fabiozagaria/mamy-site.git
cd mamy-site
npm ci
npm run dev
```

Aprire l’indirizzo locale mostrato da Vite.

## Creare una versione pubblicabile

```sh
npm run build
npm run preview
```

La cartella `dist/` contiene il sito statico completo. Può essere pubblicata su un servizio di hosting statico, anche indipendentemente da ChatGPT Sites. Le immagini e i font sono inclusi nel repository.

## Dove modificare i contenuti

| File o cartella | Contenuto |
| --- | --- |
| `src/main.jsx` | Nome, collegamento Instagram, testi, categorie e schede delle creazioni. |
| `src/styles.css` | Colori, spazi, composizione e impaginazione su telefono e desktop. |
| `src/fonts.css` | Definizioni dei font locali. |
| `public/images/` | Immagini illustrative, da sostituire con foto reali. |
| `index.html` | Titolo del browser, descrizione e metadati. |

Il collegamento Instagram è attualmente `null` nell’oggetto `profile`: inserire l’URL completo del profilo reale. Finché non è configurato, il pulsante mostra una nota e non porta a un profilo inventato.

La galleria usa una fotografia illustrativa a tre pannelli. Nella versione definitiva conviene usare una fotografia per ogni creazione, aggiornando la struttura delle schede e il CSS.

Non sono state inventate testimonianze, recapiti o informazioni biografiche. Le immagini generate sono indicate come esempi anche nella pagina. I testi in prima persona sono proposte da approvare con mamma.

## Piccole modifiche dal telefono

1. Aprire questo repository nel browser e accedere a GitHub.
2. Aprire, per esempio, `src/main.jsx` o `src/styles.css` e scegliere la modifica del file (icona della matita, se disponibile).
3. Salvare con **Commit changes**: GitHub conserva la versione e la cronologia delle modifiche.

Per un editor più completo si può provare https://github.dev/fabiozagaria/mamy-site dal browser; su schermi piccoli l’interfaccia può essere meno comoda. Questo editor consente di modificare file, ma non esegue la build di Vite.

**Questo repository è una copia recuperabile del progetto. Non è ancora collegato a una pubblicazione automatica:** salvare una modifica su GitHub non aggiorna il link di ChatGPT Sites. Per aggiornare il sito occorre creare la nuova build e pubblicarla, oppure configurare in futuro un hosting collegato a GitHub.

Il repository non contiene credenziali né configurazione interna di ChatGPT Sites. Per mantenere il sito attuale, usare il suo progetto esistente; per pubblicarlo altrove bastano i sorgenti e la build statica.

## Recuperare la prima versione

Per consultarla usare il tag `v0.1.0` su GitHub. Per lavorare su una copia della prima versione:

```sh
git switch -c ripristino-prima-versione v0.1.0
npm ci
npm run build
```

Il QR code andrà preparato sull’indirizzo pubblico definitivo dopo la revisione con mamma. La pagina attuale dichiara `noindex,nofollow` perché è una bozza; questa direttiva non rende privato il link pubblico.
