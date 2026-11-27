# Turni · Francesco Paolo Schiavo

L'app per PC e telefono. L'app vera e propria (questa cartella) non contiene né turni né nomi.
Il file dei turni e il tuo piano vanno nel tuo database Firebase, protetto dalla tua email e password.

## Cosa c'è in questa cartella

| File | A cosa serve |
|---|---|
| `index.html` | l'app |
| `firebase-config.js` | il collegamento al tuo progetto Firebase (lo compili tu, punto 5) |
| `firestore.rules` | le regole del database: entra solo il tuo account (punto 4) |
| `manifest.webmanifest`, `icons/` | nome e icona quando la installi |
| `sw.js` | la fa funzionare anche senza rete |

Sono circa 30 minuti, da fare una volta sola.

## 1. Crea il progetto Firebase

1. Vai su **console.firebase.google.com** e accedi con il tuo account Google.
2. **Crea un progetto**, per esempio `turni-schiavo`. Google Analytics non serve: puoi spegnerlo.
3. Nella pagina del progetto aggiungi un'app **Web** (l'icona `</>`), con nome `Turni`. Firebase Hosting non serve.
4. Ti mostra un blocco `firebaseConfig` con `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`. Tienilo aperto: serve al punto 5.
   Lo ritrovi sempre in ⚙️ **Impostazioni progetto** → **Le tue app**.

## 2. Il database (Cloud Firestore)

1. Apri **Firestore Database** → **Crea database**.
2. Posizione: una in Europa, per esempio `eur3` oppure `europe-west8` (Milano). Dopo non si cambia.
3. Scegli la **modalità produzione** (tutto chiuso). Le regole giuste le metti al punto 4.

## 3. L'accesso (Authentication)

1. Apri **Authentication** → **Inizia** → **Metodo di accesso** → **Email/password** → attiva → salva.
2. Scheda **Utenti** → **Aggiungi utente**: la tua email e una password lunga.
3. Nella lista copia l'**UID utente** (una sigla lunga di lettere e numeri).
4. Consigliato: **Authentication** → **Impostazioni** → **Azioni utente**: togli **Abilita creazione (registrazione)**. Così nessun altro può creare un account nel tuo progetto.

## 4. Le regole del database

1. **Firestore Database** → scheda **Regole**.
2. Cancella tutto e incolla il contenuto del file `firestore.rules`.
3. Sostituisci `INCOLLA_QUI_IL_TUO_UID` con l'UID del punto 3 (lascia le virgolette).
4. **Pubblica**.

Così legge e scrive solo il tuo account. Chiunque altro, anche conoscendo l'indirizzo dell'app, non vede niente.

## 5. Collega l'app al tuo progetto

Apri `firebase-config.js` con un editor di testo semplice (Blocco note su Windows, TextEdit in "testo semplice" su Mac).
Copia uno per uno i valori del punto 1, tra le virgolette, e salva.

La `apiKey` di Firebase non è una password: dice solo a quale progetto collegarsi. La protezione sono le regole del punto 4.

## 6. Pubblica l'app

Carica **tutto il contenuto di questa cartella** sul tuo hosting **https**: nella radice del sito o in una sottocartella, va bene uguale.
Non caricare nient'altro: né il file Excel, né la cartella `test` del progetto (contiene i turni di tutti).

Facoltativo: in **Authentication** → **Impostazioni** → **Domini autorizzati** aggiungi il dominio del sito.

## 7. Usala sul telefono e sul PC

1. Apri l'indirizzo del sito.
   - iPhone (Safari): Condividi → **Aggiungi alla schermata Home**.
   - Android (Chrome): menu ⋮ → **Installa app**.
   - PC (Chrome o Edge): l'icona **Installa** nella barra dell'indirizzo.
2. Apri l'app → ☁️ **Accedi** → email e password del punto 3.
3. Sul primo dispositivo carica il file `.xlsx`: va nel cloud da solo. Sugli altri arriva da solo dopo l'accesso.

## Come funziona la sincronizzazione

- Ogni modifica si salva sul dispositivo e, dopo un secondo, nel cloud. Gli altri dispositivi collegati si aggiornano da soli.
- Senza rete l'app funziona lo stesso. Le modifiche partono quando torna la rete (pallino arancione = in attesa).
- Se cambi qualcosa su due dispositivi, vale l'ultima modifica. Quella di prima la riprendi con ↩️.
- ☁️ → **Salva nel cloud anche il file dei turni**: se lo spegni, nel cloud va solo il tuo piano e il file `.xlsx` lo carichi su ogni dispositivo.
- ☁️ → **Cancella i miei dati dal cloud** toglie tutto da Firebase. Sui dispositivi i dati restano.

Il pallino accanto a ☁️: verde = tutto salvato, blu = sto salvando, arancione = aspetto la rete, rosso = errore (toccalo per leggere cosa succede).

## Aggiornare l'app

Quando ricevi una versione nuova, sostituisci i file **tranne `firebase-config.js`**: quello è il tuo collegamento.
Alla prima apertura con la rete il telefono scarica la versione nuova.

## Costi

Basta il piano gratuito **Spark**, senza carta di credito: il tuo uso è molto sotto i limiti gratuiti.

## Senza cloud

`Turni_2027.html` (fuori da questa cartella) è la stessa app in un solo file. Si apre sul PC anche senza internet, ma non si sincronizza.
