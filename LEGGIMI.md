# Turni · app installabile (PWA)

Questa cartella è l'app Turni pronta da mettere su internet e da installare su PC, Android e iPhone.
Funziona anche senza rete. Il ☁️ cloud (facoltativo) tiene uguali PC e telefono. Sul PC l'app può prendere da sola il file
dei turni dalla cartella condivisa (passo 7).

| File | A cosa serve |
|---|---|
| `index.html` | l'app |
| `sw.js` | la fa funzionare senza rete e porta gli aggiornamenti |
| `manifest.webmanifest`, `icons/` | nome, colori e icone dell'app installata |
| `firebase-config.js` | **il tuo** collegamento al cloud (all'inizio è vuoto: cloud spento) |
| `firestore.rules` | le regole del database: entra solo il tuo account |

## 1. Il cloud Firebase (facoltativo, una volta sola)

Senza questo passo l'app va lo stesso, ma il piano resta sul dispositivo dove lo fai.

1. Apri <https://console.firebase.google.com> con il tuo account Google e crea un progetto (per esempio `turni`). Google Analytics non serve.
2. **Authentication** → Inizia → **Metodo di accesso** → **Email/password** → Attiva → Salva.
3. **Authentication** → **Utenti** → Aggiungi utente: la tua email e una password. Sono quelle che userai nell'app.
4. **Authentication** → **Impostazioni** → Azioni utente: togli "Abilita la creazione (registrazione)", così nessun altro può crearsi un account.
5. **Firestore Database** → Crea database → posizione in Europa (per esempio `europe-west8`, Milano) → modalità di produzione.
6. Firestore → **Regole**: cancella tutto, incolla il contenuto di `firestore.rules` → **Pubblica**.
7. ⚙️ **Impostazioni progetto** → Le tue app → icona **`</>`** (Web) → nome `Turni` → Registra (Firebase Hosting non serve).
8. Copia i valori di `firebaseConfig` (apiKey, authDomain, projectId, …) dentro `firebase-config.js`, al posto delle scritte `INCOLLA…`. Salva il file.
9. Tieni da parte questo `firebase-config.js`: è tuo, ti servirà a ogni aggiornamento.

## 2. Pubblicare su https (Netlify, gratis)

L'app installabile ha bisogno di un indirizzo `https://`. Qui usiamo Netlify perché basta trascinare la cartella.

1. Crea un account gratuito su <https://app.netlify.com>.
2. **Add new site** → **Deploy manually** e trascina la cartella `pwa` (quella con il tuo `firebase-config.js`).
3. Site configuration → **Change site name**: scegli il nome una volta per tutte (per esempio `https://turni-schiavo.netlify.app`). Cambiarlo dopo vuol dire cambiare indirizzo (vedi passo 6).
4. Apri l'indirizzo: deve comparire l'app. Se hai fatto il passo 1, ☰ → ☁ **Accedi** e usa email e password del passo 1.3.

Va bene anche un altro hosting statico con https (GitHub Pages, Firebase Hosting, …): si carica la stessa cartella.

## 3. Installare l'app

**Android (Chrome)**
1. Apri l'indirizzo in Chrome.
2. Menu **⋮** → **Installa app** (o "Aggiungi a schermata Home") → Installa.
3. L'icona Turni compare tra le app. L'app installata vede gli stessi dati di Chrome a quell'indirizzo.

**iPhone (Safari)**
1. Apri l'indirizzo in **Safari**.
2. Tasto **Condividi** → **Aggiungi alla schermata Home** → Aggiungi.
3. Apri Turni dall'icona. Su iPhone l'app installata ha una memoria sua, separata da Safari: la prima volta carica il file dei turni oppure accedi al ☁️ cloud (il file dei turni arriva dal cloud solo se lo salvi lì, passo 8).

**PC (Chrome o Edge)**: icona di installazione a destra nella barra dell'indirizzo → Installa.

## 4. Aggiornare l'app già pubblicata (tenendo il tuo firebase-config.js)

1. Scompatta il nuovo `Turni-PWA.zip`.
2. Copia il **tuo** `firebase-config.js` (passo 1.9) nella nuova cartella `pwa`, sostituendo quello vuoto.
3. Netlify → il tuo sito → **Deploys** → trascina la nuova cartella `pwa` nel riquadro "Need to update your site?".
4. Fatto: stesso indirizzo, quindi piano e dati restano dove sono.

Se dimentichi il passo 2 il cloud si spegne (l'app mostra "Il cloud non è ancora collegato"), ma il piano sul dispositivo non si perde: ripeti i passi 2 e 3.

## 5. Come arriva la nuova versione all'app installata

1. Non serve reinstallare niente.
2. Apri l'app con internet: carica subito la versione nuova dal sito e la salva per quando sei senza rete.
3. Se la rete è molto lenta (più di 4 secondi) apre la copia salvata e prende la nuova versione in sottofondo: la vedi alla prossima apertura.
4. Senza rete si apre l'ultima versione già vista, con i tuoi dati.

## 6. Il piano salvato: stesso indirizzo o indirizzo nuovo

Il browser tiene il piano e il file dei turni **per indirizzo** e per dispositivo.

- **Stesso indirizzo** (aggiornamenti del passo 4): non devi fare niente, ritrovi tutto.
- **Indirizzo nuovo** (altro nome del sito, altro hosting, oppure passi dal vecchio file `Turni-2027.html` all'app): per il browser è un'app nuova e vuota. Due modi per portare il piano:
  1. **Con il cloud**: sul nuovo indirizzo ☰ → ☁ Accedi. Il piano arriva da solo. Il file dei turni arriva solo se è acceso «Salva nel cloud anche il file dei turni» (passo 8); se no caricalo o collega la cartella (passo 7).
  2. **Senza cloud**: sul vecchio indirizzo ☰ → **⬇ Salva una copia del piano** (scarica un file `.json`). Sul nuovo indirizzo carica il file dei turni `.xlsx` e rispondi a «👋 Chi sei?», poi ☰ → **⬆ Riapri una copia** e scegli quel `.json`.
- Dopo il passaggio, disinstalla la vecchia app e installa quella del nuovo indirizzo (passo 3).

## 7. Il file dei turni dalla cartella condivisa (sul PC)

Sul PC, con **Chrome o Edge**, l'app prende da sola il file dei turni dalla cartella dove lo salvano i colleghi e ti dice
cosa è cambiato per te. Vale per l'app installata, per l'indirizzo `https://` e per `Turni-2027.html` aperto con doppio clic.

**Collegare la cartella, una volta sola**
1. ☰ → **🔗 Cartella condivisa** → **🔗 Collega la cartella**. Su un dispositivo nuovo c'è anche **🔗 Collega la cartella condivisa** nella schermata iniziale.
2. Scegli la **cartella** dove sta il file, non il file: così l'app trova anche le versioni nuove con un altro nome. Chrome non fa scegliere Desktop, Documenti o Download interi (dice che la cartella contiene file di sistema): scegli la sottocartella del file.
3. Conferma quando il browser chiede se l'app può vedere i file della cartella.
4. La prima volta l'app chiede **👋 Chi sei?** (passo 9).

**Quale file prende.** Il `.xlsx` più nuovo della cartella, senza guardare nelle sottocartelle; se alcuni hanno "turn" nel
nome, solo quelli. Non prende i file con un altro anno nel nome (il file del 2028 non sostituisce quello del 2027: per
passare all'anno nuovo lo carichi a mano) né i file `~$…` che Excel crea mentre il file è aperto.

**Quando guarda.** Quando apri l'app, quando ci torni sopra (al massimo ogni 5 secondi), ogni 5 minuti mentre è aperta e
quando premi **🔄 Controlla ora** (☰ → 🔗 Cartella condivisa). Se il file non è cambiato non lo rilegge.

**Cosa ti segnala.** Nell'📅 Anno, sopra il riquadro del giorno, compare **📂 Il file dei turni è cambiato** con:
- i tuoi giorni cambiati, prima → dopo; toccane uno per aprirlo;
- **✏️ c'è una tua modifica** quando il file cambia un giorno dove hai ferie, uno scambio, una copertura o un viaggio. L'app non cambia e non toglie niente del tuo piano: controlla tu quel giorno;
- **⚠️ nessuno ti copre** o **✅ ora sei coperto** per le ferie e le ROL che hai messo;
- quanti turni dei colleghi sono cambiati («3 turni dei colleghi»), senza nomi: i loro turni li vedi in 📊 Excel.

Più versioni non ancora viste compaiono insieme. Anche un file caricato a mano viene confrontato così.

**«Sì, lo so».** L'avviso sparisce, anche sugli altri dispositivi collegati al ☁️ cloud, e i cambi vanno in ☰ → ⚙️ Regole
→ 📂 Cartella condivisa → **🕘 Storico dei cambi del file**. Lo storico tiene le ultime 30 versioni.

**Limiti del browser**
- Serve **Chrome o Edge su un computer**. Firefox, Safari, Android e iPhone non sanno collegare una cartella: ⚙️ Regole lo dice, e il file si carica a mano da ☰ → 📂 Carica il file dei turni, come prima.
- Dopo un riavvio Chrome ed Edge possono chiedere di nuovo il permesso: nell'Anno compare **📂 Controlla la cartella** e basta un clic. Se Chrome propone **«Consenti a ogni visita»**, sceglilo e non lo chiede più. Non sempre lo propone, soprattutto con il file aperto dal disco.
- Se il browser non sa conservare il collegamento, ⚙️ Regole scrive «vale finché tieni aperta la pagina»: alla prossima apertura collega di nuovo la cartella.
- Se la cartella non si raggiunge (spostata, rinominata o senza rete) compare **📂 Cartella non raggiungibile**: toccalo per riprovare o per collegarla di nuovo.
- Il collegamento resta nel browser di quel PC, mai nel cloud. **Scollega** in ⚙️ Regole lo toglie; il file resta quello di adesso.
- Non è stato provato con una vera cartella di rete o sincronizzata (per esempio OneDrive). Se non va, il file si carica sempre a mano.

**Sul telefono e sugli altri dispositivi**
- Il file nuovo arriva dal ☁️ cloud solo con «Salva nel cloud anche il file dei turni» acceso (passo 8).
- L'avviso dei cambi arriva comunque, perché sta nel tuo piano (solo i tuoi giorni, nessun nome). Se lì c'è ancora il file di prima, l'avviso dice **«📱 Qui c'è ancora il file di prima…»**: caricalo a mano.
- ⚙️ Regole dice su quale computer è collegata la cartella e quando è stata controllata. Dopo più di 24 ore senza controlli nell'Anno compare **📂 Cartella controllata ieri** (o «… n giorni fa»): apri l'app sul PC.

## 8. ☁️ Il file dei turni nel cloud: prima di accenderlo

Il file dei turni contiene **i nomi e i turni dei colleghi** e dati dell'azienda. Per questo il cloud salva di base **solo
il tuo piano**: regole, ferie, scambi, «Chi sei», avvisi dei cambi del file.

- Il file va nel cloud solo se in ☰ → ☁ Cloud accendi **«Salva nel cloud anche il file dei turni»**. Sotto c'è l'avviso «⚠️ Il file contiene i turni dei colleghi e dati dell'azienda: accendilo solo se puoi tenerli nel tuo account.» Accendilo solo se le regole della tua azienda lo permettono.
- Se usavi già l'app, la tua scelta resta com'era. Le versioni di prima la salvavano accesa: resta accesa finché non la togli.
- Quando la spegni l'app chiede se togliere il file dal cloud; il piano resta sincronizzato e gli altri dispositivi non rimettono il file.
- Con la scelta spenta, sul telefono il file si carica a mano; l'avviso dei cambi arriva lo stesso (passo 7).
- ⬆ Riapri una copia riporta anche la scelta salvata nella copia.

## 9. Dare l'app a un collega, anche OPS L3

L'app va bene per ogni UTR Manager e OPS L3 del file. Ognuno usa la sua copia, sul suo dispositivo, con il suo piano.

**Cosa dargli, a scelta**
- **Senza cloud**, il modo più semplice: il file `Turni-2027.html`, da aprire con doppio clic, oppure `Turni-PWA.zip` così com'è (il suo `firebase-config.js` è vuoto), da pubblicare su un sito suo (passi 2 e 3). Il suo piano resta sul suo dispositivo.
- **Con un cloud suo**: fa lui i passi 1 e 2 con **il suo** account Google (il suo progetto Firebase, il suo `firebase-config.js`, il suo indirizzo). Così il suo piano, e il file se lo accende, stanno nel suo account e non nel tuo.
- **Non dargli la tua email e password del cloud.** Con lo stesso account vedrebbe e cambierebbe il tuo piano, e il suo «Chi sei» diventerebbe anche il tuo su tutti i tuoi dispositivi.

**La prima volta (per il collega)**
1. Carica il file dei turni, o collega la cartella condivisa (passo 7).
2. **👋 Chi sei?** compare una volta sola su quel dispositivo, con due gruppi: **🧑‍💼 UTR Manager** e **🦺 OPS L3**. Scegli il tuo nome.
3. Si apre ⚙️ Regole. Per chi non è Francesco il rientro a casa è spento e l'app conta i «riposi lunghi» (i blocchi di giorni liberi di fila). Se torni a casa nei giorni liberi, accendilo e scrivi la città.
4. In 🏖️ Ferie e ROL → «Quanto maturi» controlla ferie, ROL ed ex festività (di base 28 giorni l'anno, ROL 3,33 h ed ex festività 2,67 h al mese).
5. Persona sbagliata? ⚙️ Regole → **Chi sei**.

**Per un OPS L3**
- I turni si confrontano solo con gli altri OPS L3: il tuo AM o PM è coperto se un altro L3 fa lo stesso turno o CS, la tua notte solo se un altro L3 fa la notte. UTR e OP MGR non contano. Vale per il «!» del turno scoperto e per i consigli.
- 📊 Excel mostra le colonne OPS L3 (la tua con «(tu)»; tocca la casella di un collega per provare uno scambio), le colonne OP MGR solo da vedere e la riga «Copertura L3». Le colonne UTR non ci sono, come un UTR non vede quelle L3.
- Scambi e «🙋 Mi copre» solo con altri OPS L3, con lo stesso controllo delle 11 ore di riposo.
- «👥 Con te» elenca tutti quelli in turno con te: UTR, L3 e OP MGR.
- Le copie dell'app di prima di questa versione non conoscono gli L3 e chiedono di nuovo «Chi sei» tra gli UTR: dagli questa versione.

## 10. Le altre novità di questa versione

**«Chi sei» una volta sola.** Su un dispositivo nuovo l'app lo chiede al primo file e poi non più, neanche con un file
nuovo o dopo un riavvio. Con il ☁️ cloud la scelta arriva anche agli altri tuoi dispositivi. Chi aveva già salvato le
regole con le versioni di prima non deve rispondere.

**ROL ed ex festività separate.** In 🏖️ Ferie e ROL → «Quanto maturi» ci sono «ROL al mese / all'anno» ed «Ex festività
al mese / all'anno»; «A fine anno» e «📒 Mese per mese» le mostrano separate. Sulla schermata principale il riquadro
«ROL + ex fest. da usare» le somma.
- Di base ROL 3,33 h ed ex festività 2,67 h al mese (40 + 32 h l'anno): insieme le stesse 6 h di prima.
- Un giorno di ROL usa prima le ex festività dell'anno, poi le ROL. Se prendi ROL presto, le ex festività di un mese possono andare sotto zero anche se il totale basta, come le ferie prese in anticipo.
- Nessuna delle due passa all'anno dopo: si perdono il 31/12. Le ore portate dalla busta paga si scrivono a gennaio in 📒 Mese per mese.
- ROL ed ex festività insieme al massimo 40 h al mese.
- Il valore unico salvato dalle versioni di prima diventa 2,67 h di ex festività (tutto il valore, se è meno) e il resto ROL (6 h → 3,33 + 2,67; 8 h → 5,33 + 2,67): il totale non cambia. Un mese della busta paga già scritto tiene il suo totale.
- Le copie vecchie dell'app mostrano il totale giusto. Se in questa versione scrivi le ex festività di un mese, una copia vecchia può perderle quando salva (il totale del mese resta).

**Il turno scoperto non resta per sempre.** Il «!» di un turno che nessuno copre finisce quando:
- segni le ferie o la ROL di quel giorno **✅ approvata** (nel riquadro del giorno, in Ferie e ROL o con «✅ Segna approvate» di un viaggio): da lì la copertura la organizza chi approva. «⏳ Da approvare» lo fa tornare;
- il giorno è passato: dal giorno dopo non c'è più (se l'app resta aperta, si aggiorna quando ci torni);
- un collega prende il turno: 🙋 Mi copre, uno scambio, o un file nuovo dove un collega del tuo gruppo fa quel turno.

Finché c'è si vede dove si vedeva: il «!» sul giorno, il riquadro del giorno, «⚠️ n turni scoperti», Excel, Ferie e ROL e
il CSV. Dopo, il riquadro del giorno scrive «… approvata, avviso chiuso» o «… giorno passato, avviso chiuso». Le copie
vecchie dell'app mostrano ancora il «!» sui giorni approvati.

## Scelte fatte (per chi mantiene l'app)

- **Un solo sorgente**: `Turni-2027.html` (con `"pwa": false` resta il file da aprire con doppio clic). Questa cartella la genera `node tools/build-pwa.cjs`, che mette `"pwa": true`, il manifest, l'icona per iPhone e `firebase-config.js`, scrive `sw.js` e le icone e crea `Turni-PWA.zip`.
- **Manifest**: nome "Turni · ferie e ROL", nome breve "Turni", `display: standalone`, `orientation: any` (l'app ha anche la vista PC e tablet), `id` e `start_url` = `./` (vale in qualsiasi cartella del sito), colore `#d97757` e sfondo `#faf9f5` come l'app.
- **Icone**: calendario bianco su terracotta, 192 e 512 px, 512 px "maskable" per Android, 180 px per iPhone.
- **Cache**: l'app prima dalla rete e poi dalla cache (aggiornamenti subito, nessun tasto "aggiorna"); `firebase-config.js` sempre prima dalla rete, così una configurazione nuova vale subito. I file del Firebase SDK si salvano in cache al primo uso: il cloud riparte anche offline. Le chiamate a Firebase Auth e Firestore non passano dalla cache.
- **Hosting**: Netlify (trascini la cartella, https gratis, aggiornamento sullo stesso indirizzo).
- **Tasto ☁ Cloud**: ultima voce del menu ☰ (con il pallino di stato), più "Accedi al cloud" nella schermata iniziale di un dispositivo nuovo. Nessun tasto in più sulla schermata principale.
- **Rete**: l'app contatta solo il Firebase SDK (`www.gstatic.com/firebasejs/`) e i servizi Firebase, e solo con il cloud configurato. La cartella condivisa si legge sul PC, senza rete in più.
- **«Chi sei»**: `cfg.meOk` nelle regole salvate (anche nel cloud), `false` su un dispositivo nuovo o dopo regole illeggibili. Le regole salvate dalle versioni di prima hanno il nome ma non `meOk`: contano come scelta già fatta, così Francesco non deve rispondere. OP MGR non si sceglie: non ha un gruppo di copertura.
- **OPS L3**: stessa regola di copertura degli UTR dentro il gruppo di chi sei; i dati salvati dalle versioni di prima hanno già il gruppo L3 e i suoi codici, quindi un L3 si sceglie senza ricaricare il file.
- **Cartella condivisa**: `showDirectoryPicker` (Chrome ed Edge sul computer). Il collegamento sta in IndexedDB `turni_app_link`, solo su quel dispositivo; avvisi e storico in `cfg.fileLog`, la cartella vista dagli altri dispositivi in `cfg.fileLink`. Al massimo 30 versioni e 40 tuoi giorni per versione: 37,7 KB nel documento `state` nel caso peggiore (il limite è 1 MB). Nessuna chiave localStorage e nessun campo Firestore nuovo.
- **File nel cloud**: `cfg.cloudData` spento di base per chi installa adesso; una scelta già salvata resta.
- **ROL ed ex festività**: `cfg.rolMonth` resta ROL + ex festività (il vecchio valore unico) e `cfg.exfMonth` è la parte di ex festività; un mese della busta paga è `{ rol, exf }`, con `exf` solo se scritto. Così le copie vecchie leggono il totale giusto.
- **Turno scoperto**: `TurniCore.build(data, plan, cfg, raw, oggi)`; l'avviso finisce con l'approvazione (`plan.appr`, il campo di sempre) o dal giorno dopo.
