# Donkey CampSuite e D-Guard: download

Qui si scaricano le app **Donkey CampSuite** (l'app per il camper: livella, inclinometro, bussola, gomme, quadro strumenti, batterie, antifurto)
e **D-Guard** (la guardia antifurto, sul telefono che resta nel camper), finché non sono sul Play Store.

## Installare

1. Apri la cartella [apk](apk), tocca il file dell'ultima versione e poi «Download» (scarica il file `.apk`).
2. Aprilo sul telefono Android. La prima volta Android chiede di consentire l'installazione da quell'app (browser o file): consenti.
3. Le versioni nuove si installano sopra la vecchia: i dati restano.

Donkey CampSuite alla prima apertura chiede una **chiave di prova**: senza chiave non si apre.

Dentro Donkey CampSuite: **Impostazioni › Aggiornamenti › Cerca aggiornamenti** fa tutto da solo.

## File per gli aggiornamenti automatici

| File | Per | Contiene |
|---|---|---|
| `versione.json` | Donkey CampSuite | ultima versione ufficiale |
| `prova.json` | Donkey CampSuite | ultima versione di prova (solo con «Ricevi anche le versioni di prova») |
| `business.json` | CampSuite Business | ultima versione |
| `guardia.json` | D-Guard | ultima versione ufficiale |
| `guardia-prova.json` | D-Guard | ultima versione di prova |

Ogni file: `versionCode` (numero che cresce sempre), `versionName`, `data`, `note`, `apk` (indirizzo del file nella cartella `apk/` di questa repo).
Le app scaricano solo da questa repo e installano solo un file più nuovo di quello che hanno.

I file con `PROVA` nel nome sono versioni di prova: provate solo in parte, possono avere difetti.

## Sito di prova

La cartella [docs](docs) è il sito promozionale (GitHub Pages). Per accendere i pulsanti «Scarica la demo» e «Chiedi la chiave» si scrivono i due indirizzi in cima a `docs/sito.js`. Il giorno del lancio si toglie la riga `noindex` da `docs/index.html`.
