# Turni · app installabile (PWA)

Questa cartella è l'app Turni pronta da mettere su internet e da installare su PC, Android e iPhone.
Funziona anche senza rete. Il ☁️ cloud (facoltativo) tiene uguali PC e telefono e può portare a tutta la squadra il file dei
turni e le ferie ✅ degli OPS L3 (passo 30). Sul PC l'app può prendere da sola il file dei turni dalla cartella condivisa (passo 7).

| File | A cosa serve |
|---|---|
| `index.html` | l'app |
| `sw.js` | la fa funzionare senza rete e porta gli aggiornamenti |
| `manifest.webmanifest`, `icons/` | nome, colori e icone dell'app installata |
| `firebase-config.js` | **il tuo** collegamento al cloud: nello zip preparato per Francesco è già compilato (vuoto = cloud spento) |
| `firestore.rules` | le regole del database: il tuo piano solo al tuo account, i dati della squadra solo agli account della squadra (passo 30) |

## 1. Il cloud Firebase (facoltativo, una volta sola)

Senza questo passo l'app va lo stesso, ma il piano resta sul dispositivo dove lo fai.

**Usi un progetto Firebase che serve già a un'altra app?** Va bene: salta 1.1, 1.5 e 1.7 (progetto, database e app web ci
sono già) e non cambiare le impostazioni che servono all'altra app (il passo 1.4 fallo solo se l'altra app non fa
registrare gli utenti da soli). Nelle regole (1.6) **non cancellare niente**: aggiungi solo le righe di `firestore.rules` tra
`// ---- Turni: inizio ----` e `// ---- Turni: fine ----` (al posto del blocco di Turni di prima) dentro
`match /databases/{database}/documents { … }`, accanto alle regole che ci sono, poi Pubblica. Le regole si sommano: le righe
di Turni aprono solo i documenti di Turni e non tolgono niente all'altra app. Se una regola dell'altra app apre già tutto il
database (`match /{document=**}` con `allow read` per chi ha fatto l'accesso), apre anche i dati della squadra: in quel caso
non usare la squadra (passo 30).

1. Apri <https://console.firebase.google.com> con il tuo account Google e crea un progetto (per esempio `turni`). Google Analytics non serve.
2. **Authentication** → Inizia → **Metodo di accesso** → **Email/password** → Attiva → Salva.
3. **Authentication** → **Utenti** → Aggiungi utente: la tua email e una password. Sono quelle che userai nell'app.
4. **Authentication** → **Impostazioni** → Azioni utente: togli "Abilita la creazione (registrazione)", così nessun altro può crearsi un account.
5. **Firestore Database** → Crea database → posizione in Europa (per esempio `europe-west8`, Milano) → modalità di produzione.
6. Firestore → **Regole**: cancella tutto, incolla il contenuto di `firestore.rules` → **Pubblica**.
7. ⚙️ **Impostazioni progetto** → Le tue app → icona **`</>`** (Web) → nome `Turni` → Registra (Firebase Hosting non serve).
8. Copia i valori di `firebaseConfig` (apiKey, authDomain, projectId, …) dentro `firebase-config.js`, al posto delle scritte `INCOLLA…` (o dei valori che ci sono). Lascia la prima riga `window.FIREBASE_CONFIG = {`: con `const firebaseConfig = {`, come lo scrive Firebase, l'app non lo legge. Salva il file.
9. Tieni da parte questo `firebase-config.js`: se pubblichi uno `Turni-PWA.zip` con il file vuoto, rimettilo nella cartella nuova (passo 4). Lo zip preparato per Francesco lo ha già compilato.

## 2. Pubblicare su https (Netlify, gratis)

L'app installabile ha bisogno di un indirizzo `https://`. L'app di Francesco è su GitHub Pages, gratis:
<https://paolos74.github.io/Turnistica/> (repository `Turnistica`). Per aggiornarla si caricano nel repository i file della
nuova cartella `pwa`, allo stesso indirizzo. I passi qui sotto sono un'alternativa con Netlify, per chi parte da zero.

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
3. Apri Turni dall'icona. Su iPhone l'app installata ha una memoria sua, separata da Safari: la prima volta carica il file dei turni oppure accedi al ☁️ cloud (il file dei turni arriva dal cloud se il tuo account è nella squadra, passo 30, o se lo salvi lì, passo 8).

**PC (Chrome o Edge)**: icona di installazione a destra nella barra dell'indirizzo → Installa.

## 4. Aggiornare l'app già pubblicata

1. Scompatta il nuovo `Turni-PWA.zip`.
2. Apri `firebase-config.js` della nuova cartella `pwa`: se ci sono i tuoi valori (lo zip preparato per Francesco li ha già), lascialo così; se c'è scritto `INCOLLA…`, mettici il tuo (passo 1.9).
3. Netlify → il tuo sito → **Deploys** → trascina la nuova cartella `pwa` nel riquadro "Need to update your site?".
4. Fatto: stesso indirizzo, quindi piano e dati restano dove sono.

Se dimentichi il passo 2 il cloud si spegne (l'app mostra "Il cloud non è ancora collegato"), ma il piano sul dispositivo non si perde: ripeti i passi 2 e 3.

## 5. Come arriva la nuova versione all'app installata

1. Non serve reinstallare niente.
2. Apri l'app con internet: carica subito la versione nuova dal sito e la salva per quando sei senza rete.
3. Se la rete è molto lenta (più di 4 secondi) apre la copia salvata e prende la nuova versione in sottofondo: la vedi alla prossima apertura.
4. Senza rete si apre l'ultima versione già vista, con i tuoi dati.
5. **🔄 Aggiorna**: se l'app è già aperta quando pubblichi una versione nuova, in alto (tra ↩️ ↪️ e ☰) compare il pulsante
   **🔄 Aggiorna**, con l'avviso «🆕 C'è una nuova versione dell'app». L'app controlla quando la apri, quando ci torni da
   un'altra app o scheda (di solito compare in pochi secondi) e ogni 30 minuti se resta aperta davanti a te.
   - Aggiorna ricarica l'app nuova: il piano, le regole e il file restano (sono già salvati sul dispositivo a ogni modifica).
   - Se non lo tocchi resta lì finché l'app è aperta; alla prossima apertura l'app è già quella nuova.
   - Senza rete non si controlla; se il pulsante c'è già, Aggiorna funziona anche offline (la versione nuova è già salvata).
   - Il file `Turni-2027.html` aperto dal disco non ha questo avviso: per aggiornarlo si sostituisce il file.
   - La prima volta che pubblichi questa versione arriva come prima (alla prossima apertura): l'avviso c'è dalle versioni dopo.

## 6. Il piano salvato: stesso indirizzo o indirizzo nuovo

Il browser tiene il piano e il file dei turni **per indirizzo** e per dispositivo.

- **Stesso indirizzo** (aggiornamenti del passo 4): non devi fare niente, ritrovi tutto.
- **Indirizzo nuovo** (altro nome del sito, altro hosting, oppure passi dal vecchio file `Turni-2027.html` all'app): per il browser è un'app nuova e vuota. Due modi per portare il piano:
  1. **Con il cloud**: sul nuovo indirizzo ☰ → ☁ Accedi. Il piano arriva da solo. Il file dei turni arriva se sei nella squadra (passo 30) o con «Salva nel cloud anche il file dei turni» acceso (passo 8); se no caricalo o collega la cartella (passo 7).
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
- **✍️ Ultima modifica di Mario Rossi**: chi ha salvato il file, come lo scrive il file stesso (in Excel è File → Informazioni →
  «Ultima modifica di»). Se il file non lo dice: **✍️ Il file non dice chi l'ha modificato**. Con più versioni insieme:
  **✍️ Ultime modifiche di …** con i nomi, e «1 senza nome» per ogni versione senza un nome da mostrare (il file non lo dice,
  versione letta prima di questo aggiornamento): il nome di una versione non passa mai a un'altra;
- i tuoi giorni cambiati, prima → dopo; toccane uno per aprirlo;
- **💬** quando su un tuo giorno cambia solo il commento del file (nuovo, cambiato o tolto): «mar 1 giu AM · 💬 esce alle 12:00» (passo 31);
- **✏️ c'è una tua modifica** quando il file cambia un giorno dove hai ferie, uno scambio, una copertura o un viaggio. L'app non cambia e non toglie niente del tuo piano: controlla tu quel giorno;
- **⚠️ nessuno ti copre** o **✅ ora sei coperto** per le ferie e le ROL che hai messo;
- quanti turni dei colleghi sono cambiati («3 turni dei colleghi»), senza nomi: i loro turni li vedi in 📊 Excel.

Più versioni non ancora viste compaiono insieme. Anche un file caricato a mano viene confrontato così. Il messaggio in basso
dice quanti tuoi turni sono cambiati e chi ha salvato il file («… · ✍️ Mario Rossi»). Con la 👥 squadra (passo 30) il file
della cartella va da solo a tutti, uno caricato a mano solo se rispondi «Sì».

**Segnati nel calendario.** Ogni giorno dell'avviso ha l'**angolo in basso a sinistra piegato** (prugna; rosa nel tema scuro),
lo stesso dei giorni elencati nell'avviso, finché non premi «Sì, lo so»:
- nell'📅 **Anno** la casella mostra il turno di adesso, con l'angolo; la legenda dice «cambiato nel file»;
- nel **mese ingrandito** sopra il turno c'è anche il cambio, «AM→PM» (su caselle strette solo il turno di prima, barrato; se
  in altezza non c'è posto, solo l'angolo);
- nella **tua colonna di 📊 Excel** «AM→PM»; sopra la griglia «N tuoi giorni cambiati nel file» con un altro **Sì, lo so**;
- toccando il giorno (o con il mouse sopra) il riquadro del giorno dice tutti i passaggi, per esempio **📂 Cambiato nel file:
  AM → PM → NS**, e **✍️ file salvato da Mario Rossi, poi da Anna Bianchi**.

Le colonne dei colleghi non hanno segni: l'avviso conta solo quanti loro turni cambiano. Con più versioni non viste lo stesso
giorno mostra il turno di prima della prima e quello dopo l'ultima (AM → NS), il riquadro del giorno tutti i passaggi. Un giorno
che una versione dopo rimette com'era non è più segnato (lo storico tiene le due versioni). Sulle caselle più piccole, se il
codice del turno tocca l'angolo l'angolo si fa più piccolo; se non basta, il codice non si vede (il turno resta nel colore, nel
giorno aperto e nel mese ingrandito). Le barrette in basso (notte la sera, ore di ROL) partono dopo l'angolo: quella delle ore di
ROL resta lunga quanto le ore, sulla parte libera della casella. Su un OPS L3 i segni sono sui suoi giorni e nella sua colonna.

**«Sì, lo so».** Vale per tutti i giorni insieme. L'avviso e i segni spariscono, anche sugli altri dispositivi collegati al ☁️
cloud, e i cambi vanno in ☰ → ⚙️ Regole → 📂 Cartella condivisa → **🕘 Storico dei cambi del file**, ogni versione con il suo
nome («… · ✍️ Mario Rossi»). Lo storico tiene le ultime 30 versioni.

Ogni versione del file conta una volta sola, anche quando il PC e il telefono la confrontano con file diversi (per esempio sul
PC c'è ancora un file caricato a mano a cui hai risposto «No», passo 30): l'avviso la conta una volta, il riquadro del giorno
mostra il cambio una volta, e il «Sì, lo so» dato su un dispositivo vale anche sull'altro, anche se lo apri dopo.

**Chi l'ha cambiato: da sapere**
- Il nome è uno per versione: chi ha salvato il file per ultimo. Il file non dice chi ha cambiato ogni casella: se tra due
  controlli l'hanno salvato in due, l'app vede i cambi di tutti e due insieme e solo il nome dell'ultimo. Per questo accanto a
  un giorno l'app scrive solo «file salvato da …» (chi ha salvato la versione che l'ha cambiato), mai «cambiato da …».
- Con OneDrive o SharePoint il nome è quello dell'account Office di chi ha salvato, anche da Excel nel browser. La colonna
  «Modificato da» di SharePoint non è dentro il file e l'app non la vede.
- Un file scritto da un programma (un'esportazione) spesso non ha il nome, e l'app lo dice; qualche programma ricopia quello del
  modello da cui parte. L'app mostra quello che c'è nel file, come Excel; non indovina mai un nome.
- Anche un interim (nome in giallo nel file, passo 29) compare qui con il suo nome, come gli altri.
- Il nome va nel tuo piano, uno per versione, così lo vedi anche sul telefono e nello storico. Nessun altro nome dei colleghi.
- Le versioni lette prima di questo aggiornamento restano senza nome.

**Limiti del browser**
- Serve **Chrome o Edge su un computer**. Firefox, Safari, Android e iPhone non sanno collegare una cartella: ⚙️ Regole lo dice, e il file si carica a mano da ☰ → 📂 Carica il file dei turni, come prima.
- Dopo un riavvio Chrome ed Edge possono chiedere di nuovo il permesso: nell'Anno compare **📂 Controlla la cartella** e basta un clic. Se Chrome propone **«Consenti a ogni visita»**, sceglilo e non lo chiede più. Non sempre lo propone, soprattutto con il file aperto dal disco.
- Se il browser non sa conservare il collegamento, ⚙️ Regole scrive «vale finché tieni aperta la pagina»: alla prossima apertura collega di nuovo la cartella.
- Se la cartella non si raggiunge (spostata, rinominata o senza rete) compare **📂 Cartella non raggiungibile**: toccalo per riprovare o per collegarla di nuovo.
- Il collegamento resta nel browser di quel PC, mai nel cloud. **Scollega** in ⚙️ Regole lo toglie; il file resta quello di adesso.
- Non è stato provato con una vera cartella di rete o sincronizzata (per esempio OneDrive). Se non va, il file si carica sempre a mano.

**Sul telefono e sugli altri dispositivi**
- Il file nuovo arriva dal ☁️ cloud della squadra (passo 30), o con «Salva nel cloud anche il file dei turni» acceso (passo 8).
- L'avviso dei cambi e i segni sui giorni arrivano comunque, perché stanno nel tuo piano (solo i tuoi giorni e chi ha salvato il file). Se lì c'è ancora il file di prima, l'avviso dice **«📱 Qui c'è ancora il file di prima…»**: caricalo a mano (fino ad allora la casella mostra il turno del file di prima, con l'angolo e il cambio nel riquadro del giorno).
- Ad app chiusa non arriva niente: un avviso sul telefono con l'app chiusa vorrebbe un server che manda le notifiche, fuori dal piano gratuito di Firebase. Appena apri l'app il file nuovo arriva in pochi secondi, con il messaggio in basso e l'avviso nell'Anno; un avviso non ancora visto resta lì finché non premi «Sì, lo so».
- ⚙️ Regole dice su quale computer è collegata la cartella e quando è stata controllata. Dopo più di 24 ore senza controlli nell'Anno compare **📂 Cartella controllata ieri** (o «… n giorni fa»): apri l'app sul PC.

## 8. ☁️ Il file dei turni nel cloud: prima di accenderlo

Il file dei turni contiene **i nomi e i turni dei colleghi** e dati dell'azienda. Per questo il cloud salva di base **solo
il tuo piano**: regole, ferie, scambi, «Chi sei», avvisi dei cambi del file (con il nome di chi ha salvato ogni versione).

- Se il tuo account è nella squadra (passo 30) questa scelta non c'è: il file arriva dalla squadra.
- Il file va nel cloud solo se in ☰ → ☁ Cloud accendi **«Salva nel cloud anche il file dei turni»**. Sotto c'è l'avviso «⚠️ Il file contiene i turni dei colleghi e dati dell'azienda: accendilo solo se puoi tenerli nel tuo account.» Accendilo solo se le regole della tua azienda lo permettono.
- Se usavi già l'app, la tua scelta resta com'era. Le versioni di prima la salvavano accesa: resta accesa finché non la togli.
- Quando la spegni l'app chiede se togliere il file dal cloud; il piano resta sincronizzato e gli altri dispositivi non rimettono il file.
- Con la scelta spenta, sul telefono il file si carica a mano; l'avviso dei cambi arriva lo stesso (passo 7).
- ⬆ Riapri una copia riporta anche la scelta salvata nella copia.

## 9. Dare l'app a un collega, anche OPS L3

L'app va bene per ogni UTR Manager e OPS L3 del file. Ognuno usa la sua copia, sul suo dispositivo, con il suo piano.

**Cosa dargli, a scelta**
- **Con il tuo cloud** (il modo più comodo): crei tu il suo account e lo metti nella squadra (passo 30). Il suo piano resta suo.
- **Senza cloud**, il modo più semplice: il file `Turni-2027.html`, da aprire con doppio clic, oppure l'indirizzo del tuo sito, da installare come al passo 3. L'app gira sul suo dispositivo, con il suo piano. Il ☁ cloud del tuo sito è il tuo progetto: senza un account non può entrarci.
- **Con un cloud suo**: fa lui i passi 1 e 2 con **il suo** account Google (il suo progetto Firebase, il suo `firebase-config.js`, il suo indirizzo). Così il suo piano, e il file se lo accende, stanno nel suo account e non nel tuo.
- **Non dargli la tua email e password del cloud.** Con lo stesso account vedrebbe e cambierebbe il tuo piano, e il suo «Chi sei» diventerebbe anche il tuo su tutti i tuoi dispositivi.

**La prima volta (per il collega)**
1. Carica il file dei turni, o collega la cartella condivisa (passo 7).
2. **👋 Chi sei?** compare una volta sola su quel dispositivo, con due gruppi: **🧑‍💼 UTR Manager**, solo i manager che usano l'app (Francesco Paolo Schiavo e Jacopo Strino, come li scrive il file), e **🦺 OPS L3**, tutti. Scegli il tuo nome. Gli interim (nome in giallo nel file, passo 29) non ci sono mai.
   **Un altro UTR Manager**, che non è in elenco: tocca **✍️ Non sei qui?**, scrivi nome e cognome come nel file (anche «Cognome Nome» o in maiuscolo) e tocca **Avanti**. Se il nome non è nel file, o è di un interim, l'app scrive «Nome non trovato: scrivi nome e cognome come nel file». A un nuovo manager basta dire: «in Chi sei tocca ✍️ Non sei qui? e scrivi il tuo nome».
3. Poi compare **🧭 Cosa ti serve?**, anche questa una volta sola. Tre risposte:
   - **🏠 Torno a casa nei giorni liberi**: scrivi la città e tocca Avanti. Si apre ⚙️ Regole per i turni dopo cui parti e, se vuoi, i prezzi di bus e parcheggio.
   - **💡 Voglio consigli per allungare i giorni liberi**: l'app conta i «riposi lunghi» e ti dà i 💡 Consigli. Si apre subito 📅 Anno.
   - **📋 Solo turni, ferie e ROL**: tre schede (Anno, Excel, Ferie e ROL), niente consigli né rientri. Si apre subito 📅 Anno.
   Fatto: da qui l'app è pronta.
4. Per cambiare idea: ⚙️ Regole → **🧭 Cosa ti serve** (le caselle «torno a casa nei giorni liberi» e «consigli per avere più giorni liberi di fila»), poi Salva. ↩ annulla la scelta.
5. In 🏖️ Ferie e ROL → **⚙️ Quanto maturi** controlla ferie, ROL ed ex festività (di base 28 giorni l'anno, ROL 3,33 h ed ex festività 2,67 h al mese). Se in busta paga ROL ed ex festività sono una voce sola, togli la spunta «ex festività separate dalle ROL».
6. Persona sbagliata? ⚙️ Regole → **👋 Chi sei**. Se il tuo nome l'hai scritto con **✍️ Non sei qui?**, lì c'è solo finché
   resta scelto: scegliendo un altro nome e salvando, per tornare al tuo serve ☰ → **⬆ Riapri una copia** di un piano salvato
   prima (☰ → **⬇ Salva una copia del piano**).

**Per un OPS L3**
- I turni si confrontano solo con gli altri OPS L3: il tuo AM o PM è coperto se un altro L3 fa lo stesso turno o CS, la tua notte solo se un altro L3 fa la notte. UTR e OP MGR non contano. Vale per il «!» del turno scoperto e per i consigli.
- 📊 Excel mostra prima le colonne OPS L3 (la tua con «(tu)»; tocca la casella di un collega per provare uno scambio), poi quelle degli UTR MANAGER, degli OP MGR, degli OTR e degli XMDO, solo da vedere, e alla fine «Copertura L3». Un UTR vede allo stesso modo le colonne OPS L3 dopo le sue (passo 31).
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
- segni le ferie o la ROL di quel giorno **✅ approvata** (nel riquadro del giorno, o in Ferie e ROL con il tasto ⏳/✅ del periodo): da lì la copertura la organizza chi approva. «⏳ Da approvare» lo fa tornare;
- il giorno è passato: dal giorno dopo non c'è più (se l'app resta aperta, si aggiorna quando ci torni);
- un collega prende il turno: 🙋 Mi copre, uno scambio, o un file nuovo dove un collega del tuo gruppo fa quel turno.

Finché c'è si vede dove si vedeva: il «!» sul giorno, il riquadro del giorno, «⚠️ n turni scoperti», Excel, Ferie e ROL e
il CSV. Dopo, il riquadro del giorno scrive «… approvata, avviso chiuso» o «… giorno passato, avviso chiuso». Le copie
vecchie dell'app mostrano ancora il «!» sui giorni approvati.

## 11. ⏱️ Ore di ROL in un turno (uscire prima)

Nel riquadro del giorno di un turno di lavoro c'è la tendina **«⏱️ Ore di ROL…»**. Scegli quante ore, a passi di mezz'ora:
- **Esci prima**: «3 h · esci alle 19:30» su un PM 14:30–22:30;
- **Entri dopo**: «2 h · entri alle 16:30»;
- **tutto il turno**: diventa un giorno di ROL, come «⏱️ ROL 8 h».

Il giorno resta un giorno di lavoro con il suo turno, più corto. Lo vedi:
- con una barretta arancione in basso sul giorno, lunga come le ore;
- con l'orario nuovo nel riquadro del giorno, nel mese ingrandito e in Excel («PM⏱3»);
- nella lista di 🏖️ Ferie e ROL.

Le ore contano come un giorno di ROL: prima le ex festività, poi le ROL. Le trovi in 📒 Mese per mese, in «A fine anno», nel
riquadro «ROL + ex fest. da usare» e nell'avviso «ROL prima di maturarle».
- Il **motivo** è facoltativo: si scrive sotto la tendina e finisce anche nel CSV.
- Le ore sono **⏳ da approvare** finché non le segni ✅, come una ROL. Se cambi le ore tornano da approvare.
- Il turno resta tuo e non diventa «scoperto». «👥 Con te» dice chi del tuo gruppo c'è nelle ore che lasci, o «⚠️ nessun altro».
- I consigli non toccano un giorno con ore di ROL. Il rientro a casa segue la regola di sempre: conta il turno, non l'ora in cui esci.
- Si toglie con «✖ Togli le ore di ROL» nella tendina, con ✕ nella lista di Ferie e ROL, o con «↩️ Come nel file». Si annulla con ↩️.
- **Copie vecchie dell'app** (anche una PWA vecchia sul telefono con il cloud): vedono quel giorno come un turno intero, senza
  contare le ore. Non danno errori e, quando salvano, tengono le ore. Aggiornale per vedere i conti giusti.

## 12. Schermi diversi e testo grande

I mesi non si accavallano più (iPad in orizzontale, portatile 1280 px) e la pagina non è più larga dello schermo del
telefono, anche con il testo di sistema più grande.
- Il numero di mesi per riga dipende dallo spazio del calendario: 4 sul computer largo, 3 su iPad in orizzontale e portatile 1280 px, 1 sul telefono (vedi sotto).
- Con «🏷 Codici nei giorni» acceso, il codice che in una casella non sta intero non si mostra: il turno resta nel colore, nel riquadro del giorno e nel mese ingrandito. Lo stesso per ☾, 🔒 e il punto della festa quando coprirebbero il numero.
- Nel mese ingrandito su uno schermo stretto «Riposo», «Libero», «Ferie» e «Chiuso» diventano «Rip.», «Lib.», «FE», «CH».

## 13. Sul telefono

- **Un mese per riga**, con caselle grandi da toccare (almeno 44 px). L'anno si scorre dall'alto in basso; il nome del mese apre il mese ingrandito come prima.
- **I numeri in alto** stanno in una riga sola (4, o 5 con un viaggio). Se non c'è posto, per esempio con il testo di sistema grande, vanno su due righe (2 + 2 o 3 + 2), mai uno da solo.
- **Il consiglio sopra il calendario** è più basso: «Applica» sta a destra. Così sul primo schermo si vede tutto gennaio.
- **Parole per il dito**: sul telefono e sul tablet l'app dice «Tocca» invece di «Clicca». Per scegliere più giorni tieni premuto il primo e muovi il dito fino all'ultimo (passo 25); c'è ancora «↔ Più giorni» nel riquadro del giorno, poi un tocco sull'ultimo giorno.
- **📊 Excel**: la griglia parte dalla tua colonna, e la data resta ferma a sinistra quando scorri di lato.
- **La barra di stato** (l'orario e la batteria in alto) ha il colore della barra dell'app: bianca nel tema chiaro, scura nel tema scuro. Prima era arancione anche nel tema scuro.
  - Android: cambia subito, anche quando scegli ☰ → 🌙 Tema scuro. All'apertura dell'app installata, per un attimo, può essere ancora chiara.
  - iPhone e iPad con l'app installata: iOS colora la barra di stato con il tema del sistema (chiaro o scuro), non con quello scelto nell'app. Per averla scura usa il tema scuro anche in Impostazioni → Schermo e luminosità.
- **Tacca e angoli arrotondati**: barra in alto, margini, foglio del giorno e menu restano dentro la zona sicura dello schermo, anche in orizzontale.

## 14. 💡 Consigli in ordine di mese, e quelli nuovi

- **Da gennaio a dicembre**: in 💡 Consigli ci sono tutti i consigli, divisi per mese (il nome del mese sopra), in ordine di data dentro il mese. Un mese senza consigli non compare.
- **Sull'Anno** ci sono i prossimi 3 da domani (sul telefono il primo). I giorni passati e oggi non si propongono più: le ferie non si chiedono per ieri.
- **Si ricalcolano da soli** ogni volta che cambiano i turni: un file nuovo (dalla cartella condivisa, caricato a mano o dal ☁ cloud), uno scambio, un turno cambiato, una chiusura o una festa aperta.
- **🆕 Nuovo**: se il cambio crea un'occasione che prima non c'era (o la stessa con più giorni a casa), la card ha il segno «🆕 Nuovo», entra tra i 3 dell'Anno (sul telefono è quella che vedi) e l'avviso in basso la dice, per esempio «💡 Nuovo consiglio: 4 ferie → 9 giorni, 17–20 ago».
  - Il segno resta finché tieni aperta l'app; si toglie da solo quando applichi il consiglio o quando l'occasione non c'è più.
  - Ferie e ROL che metti tu, viaggi, regole, ↩️ e ↪️ non fanno comparire il segno: non sono cambi dei turni.
- 🧭 Tutti insieme e «✅ Applica tutti» usano gli stessi consigli: anche loro partono da domani.

## 15. 💶 Quanto costano i rientri

In ⚙️ Regole, sotto il rientro a casa, scrivi il **prezzo di un viaggio** (solo andata o solo ritorno). Un rientro costa
andata + ritorno, quindi il doppio. Se il prezzo cambia, ➕ Cambio di prezzo aggiunge una riga «dal [giorno] [€]».
- **Il nuovo prezzo vale dal giorno scritto, compreso.** I viaggi di prima restano al prezzo di prima. Esempio: 25 € e «dal 14 agosto 35 €». L'andata del 13 agosto costa 25 €, il ritorno del 15 agosto 35 €.
- Puoi mettere più cambi nell'anno. Correggi giorno o prezzo nella riga, ✕ la toglie, Salva li salva tutti; ↩️ torna indietro.
- **Quale giorno conta**: l'andata è il giorno dell'ultimo turno (dopo un PM, che finisce alle 22:30, il primo giorno libero); il ritorno è l'ultimo giorno libero, la sera prima del turno (prima di un PM, che inizia alle 14:30, la mattina del turno).
- **Dove lo vedi** (solo con un prezzo):
  - in fondo alla riga sotto i numeri, «💶 ≈ 1840 €»; tenendoci sopra il mouse, quanto è già speso e quanto resta da spendere;
  - nel riquadro di un giorno a casa, il costo del rientro con andata e ritorno;
  - nel mese ingrandito, il totale del mese (anche nel suggerimento sul nome del mese);
  - sui consigli, «+1 rientro · +50 €», e in 🧭 Tutti insieme;
  - in ⚙️ Regole, la stima dell'anno; nel CSV, la colonna «Costo rientro €».
- Sono stime arrotondate all'euro («≈»). I consigli non cambiano ordine per il costo.
- Senza città o con «torno a casa» spento (per esempio un collega OPS L3) il prezzo non si usa e non compare nessun costo. Il prezzo resta salvato per quando lo riaccendi.
- **Copie vecchie dell'app** (anche una PWA vecchia sul telefono con il cloud): non mostrano il costo e non danno errori. Quando salvano, tengono i prezzi. Eccezione: «Regole iniziali» della primissima versione li toglie.

## 16. 🚚 Copertura OTR

Se il file dei turni ha il gruppo degli OTR, l'app lo legge da sola e ti dice se un OTR copre il tuo pomeriggio.
- **Come lo trova**: nella riga 2 del foglio (quella con «UTR MANAGER», «OPS SUPERVISOR L3», «OP MGR») un'intestazione con
  **OTR** (per esempio «OTR MANAGER», «OTR», «OTRs») o «On the road». I nomi sono nella riga 3, come per gli altri gruppi.
  Se l'intestazione non c'è, l'app fa tutto come prima. Se nel tuo file si chiama in un altro modo, scrivilo e si aggiunge.
- **Cosa conta**: se lasci un **PM** (ferie, ROL, viaggio, scambio) e c'è un OTR in PM o CS quel giorno, il turno è coperto:
  niente «!», niente «⚠️ turno scoperto», e nel riquadro del giorno «✅ Coperto da 🚚 OTR Romano (PM)». AM e notti restano
  coperti solo dagli UTR. Se non c'è né un UTR né un OTR, il «!» resta come prima.
- **Dove lo vedi**: riquadro del giorno; «👥 Con te» (la riga 🚚 OTR, in tutti i turni); 🏖️ Ferie e ROL (colonna Copertura);
  Excel (le colonne OTR da vedere e 🚚 nella colonna PM della copertura, con i nomi tenendoci sopra il mouse); CSV (colonna
  «Copertura OTR» nei giorni del tuo PM). L'avviso del file nuovo dice «✅ ora sei coperto» anche quando ti copre un OTR.
- **Consigli**: seguono la stessa regola, quindi possono proporre ferie su un PM coperto da un OTR.
- **OPS L3**: per un L3 gli OTR non coprono (si confronta con gli altri L3); li vede solo in «👥 Con te». Gli OTR non si
  scelgono in «Chi sei».

## 17. 🏠 «Torno a Palermo» su giorni scelti da te

L'app conta un rientro quando hai almeno i giorni liberi della regola e parti dopo un turno ammesso (⚙️ Regole). Per i
giorni liberi che la regola non conta (un giorno solo, o dopo un PM) il riquadro del giorno ha **🏠 Torno a Palermo**.
- Tocca il giorno (o più giorni con ↔️ Più giorni / Maiusc+clic) e poi 🏠 Torno a Palermo. Tutto il blocco di giorni liberi
  di quel giorno diventa un rientro: numeri in alto, 🏠 del mese, costo, consigli e CSV lo contano. I giorni di lavoro della
  selezione restano come sono. Serve un turno prima e uno dopo.
- Nel riquadro: «🏠 A Palermo: rientro di 1 giorno … · segnato da te» e **↩️ Non torno** per toglierlo. Il giorno ha il
  pallino «modificato». Si annulla anche con ↩️, «↩️ Come nel file» o 🧹 Togli tutte le modifiche.
- Se aggiungi ferie accanto, il rientro segnato si allunga. Se il file nuovo mette un turno su un giorno segnato, l'avviso
  del file dice «✏️ c'è una tua modifica» e quel giorno non conta più.
- Solo con il rientro a casa acceso (con i «riposi lunghi» non c'è il pulsante). Il contrario è al punto 18.
- Copie vecchie dell'app: non lo contano e non danno errori; tengono i segni nel piano salvato.

## 18. 🚫 «Qui non torno»

Su un rientro che la regola conta, ma in cui resti a Catania, il riquadro del giorno ha **🚫 Qui non torno** (anche con più
giorni selezionati).
- Tutto il blocco di giorni liberi smette di essere un rientro: numeri in alto (−1 rientro, −N giorni), 🏠 del mese, costo,
  consigli e CSV non lo contano più. I giorni restano riposo o ferie «a Catania», con il pallino «modificato».
- Nel riquadro: «· 🚫 non torni, segnato da te» e **🏠 Torno a Palermo**, che toglie i segni di tutto il blocco e lo rifà
  rientro. Si annulla anche con ↩️, «↩️ Come nel file» (solo quel giorno) o 🧹 Togli tutte le modifiche.
- I consigli non propongono ferie che allungano un blocco segnato così (non diventerebbe un rientro).
- Se nello stesso blocco ci sono sia «🏠 Torno» sia «🚫 Qui non torno» (per esempio dopo aver aggiunto ferie tra due blocchi),
  vince «🚫 Qui non torno».
- Se il file nuovo mette un turno su un giorno segnato, l'avviso del file dice «✏️ c'è una tua modifica».
- Solo con il rientro a casa acceso. Copie vecchie dell'app: contano ancora il rientro, non danno errori e tengono il segno
  quando salvano.

## 19. 🚌 Bus e 🅿️ parcheggio

I costi di un rientro sono due: il **biglietto del bus** (il «prezzo di un viaggio» del punto 15, uguale ogni volta) e il
**parcheggio**, che si paga a 24 ore.
- In ⚙️ Regole, sotto il prezzo del viaggio: **🅿️ Parcheggio ogni 24 ore [ ] €**. Conta ogni 24 ore iniziate da quando lasci
  l'auto: se la lasci venerdì alle 8, alle 8:01 di sabato inizia il secondo giorno.
- **Quando lasci e riprendi l'auto**, se non lo scrivi tu: alla fine dell'ultimo turno (dopo un PM, che finisce alle 22:30, alle
  8 del primo giorno libero) e all'inizio del turno dopo (la notte inizia la sera prima: la NSa alle 23, la NS alle 23:30). È una stima per eccesso.
- **Cambi di prezzo**: ➕ Cambio di prezzo, poi nella tendina **bus** o **parcheggio**. Vale «dal giorno scritto, compreso»:
  ogni periodo di 24 ore prende il prezzo del giorno in cui inizia.
- **Un rientro con orari veri o uno sconto**: tocca un giorno del rientro, ⋯ Altro, **🅿️ Parcheggio di questo rientro**:
  «Lasci l'auto», «La riprendi» e «€ ogni 24 ore» (vuoto = il prezzo delle regole). Il riquadro scrive «🅿️ ven 13 ago 08:00 →
  dom 15 ago 08:01 · 3 × 24 h a 6 € · segnato da te»; **↩️ Come da regole** toglie i tuoi valori. Si annulla anche con ↩️.
  Se il rientro si allunga (ferie accanto), i tuoi valori restano.
- **Dove lo vedi**: nel riquadro del giorno «💶 ≈ 78 € · andata …, ritorno … · 🅿️ 18 €» e la riga con gli orari; in ⚙️ Regole e
  nel suggerimento della riga dei numeri le due parti («bus 1840 €, parcheggio 1086 €»); altrove (numeri in alto, mese,
  consigli, Tutti insieme, CSV) il totale.
- Esempio sul file di prova: bus 25 → 35 €, parcheggio 8 → 10 €, tutti e due dal 14 agosto: 1840 + 1086 = **2926 €**.
- Basta uno dei due per avere la stima. Con il solo bus i totali sono quelli di prima.
- Copie vecchie dell'app: contano solo il bus (o nessun costo, se manca) e tengono il parcheggio e i tuoi valori quando salvano.

## 20. 🚚 OTR anche sul CS

Se lasci un **CS** l'app ora dice chi lo copre: un collega del tuo gruppo in CS, o (per un UTR) un OTR in PM o CS. Il
riquadro scrive «✅ Coperto da 🚚 OTR Romano (PM), Gallo (PM)», e lo stesso in Ferie e ROL, nel CSV («Copertura OTR») e in
Excel (🚚 nella colonna CS della copertura). Se nessuno lo copre: «ℹ️ Nessun altro fa il tuo CS · per il CS nessun avviso».
- Il CS **non dà il «!»**: prima nessuna regola lo controllava e non cambia nulla nei numeri, nei consigli e negli avvisi.
- AM e notti non li copre mai un OTR. Un OPS L3 si confronta solo con gli L3.

## 21. 💶 Spese dei rientri, in grafico

Con un prezzo in ⚙️ Regole, il totale **💶 ≈ 2926 €** sotto i numeri dell'Anno è un pulsante: apre **💶 Spese dei rientri**.
- Il totale dell'anno e quanti rientri; con il parcheggio una barra 🚌 Bus / 🅿️ Parcheggio (sul file di prova 1840 € / 1086 €).
- Da quando hai già viaggiato, una seconda barra «Già spesi» / «Da spendere».
- 12 barre, una per mese (bus sotto, parcheggio sopra), con l'importo; il mese è quello del primo giorno libero del rientro,
  come «🏠 n» nel calendario. Tieni il dito o il mouse su una barra per il dettaglio.
- Senza prezzo niente pulsante, niente grafico e nessun €.

## 22. ⏱️ ROL che restano il 31/12

In **💡 Consigli**, sotto le card, il riquadro **⏱️ ROL che restano il 31/12** dice quante ore di ROL ed ex festività ti
restano a fine anno dopo i consigli e mostra i giorni di ROL che ti danno almeno un giorno a casa in più. Sono una scelta:
se quest'anno le vuoi farti pagare, lasciale lì.
- Ogni card ha il suo **Applica**; con due o più card c'è anche **✅ Applica i N giorni di ROL**. Si annulla con ↩.
- **✅ Applica tutti** (🧭 Tutti insieme) non le prende. Sul file di prova: Applica tutti = 110 giorni a Palermo; poi il
  riquadro offre 7 giorni di ROL (1 mar, 5 apr, 3 mag, 5 lug, 2 ago, 15 nov, 3 dic) e con tutti e sette arrivi a 117.
- Un giorno di ROL qui può allungare anche un rientro che ha già ferie (sono ore che il 31/12 restano): il titolo lo dice,
  per esempio «1 ROL + 5 ferie già → 10 giorni».
- L'app non tiene ore da parte e non propone di uscire prima: la ROL a ore resta una tua scelta, dal riquadro del giorno
  (⏱️ Ore di ROL…). Le ore che non fanno un giorno il riquadro le dice soltanto.
- Da ottobre, nell'Anno, sotto i consigli: «⏱️ Il 31/12 ti restano N h di ROL ed ex festività» con **Vedi in Consigli**.
- Queste card non hanno 🆕: il segno resta per i consigli che rendono di più.

## 23. 🏖️ Ferie e ROL più corta, e le finestre sul telefono

**Ferie e ROL**
- In alto le risposte: quante ferie e ROL ti restano a fine anno e quante sono ancora da approvare.
- **Le ferie sono messe insieme in periodi**: i giorni di ferie e ROL di fila, senza un giorno di lavoro in mezzo, sono una riga sola, per esempio «4–8 gen · 4 ferie». ROL a ore e ✈ viaggi hanno la loro riga.
- **Un solo tasto per periodo**: «⏳ Da approvare» segna approvati tutti i giorni del periodo, «✅ Approvate» li rimette da approvare. Se solo una parte è approvata dice «✅ 2 di 4». Un tocco è un solo passo di ↩.
- Tocca la riga per aprirla e vedere i giorni uno per uno, ognuno con il suo stato, e «📅 Vedi nel calendario».
- **⚙️ Quanto maturi** è una finestra: ferie, ROL ed ex festività al mese o all'anno. Si salva mentre scrivi; «Fatto» la chiude.
- 📒 Mese per mese e le chiusure sono chiusi: si aprono con un tocco.

**Le finestre sul telefono**
- ⚙️ Regole, ⚙️ Quanto maturi, 💶 Spese e ☁ Cloud prendono tutto lo schermo: ✕ sempre in alto, Salva, Fatto o Chiudi sempre in basso, anche quando scorri.
- **Il tasto indietro del telefono chiude la finestra** (o il riquadro del giorno, il ☰ menu, il mese ingrandito) e resti nell'app. Prima usciva dall'app.
- Mentre una finestra è aperta la pagina sotto non si muove. Quando scrivi, il campo resta sopra la tastiera.
- ⚙️ Regole è divisa in riquadri: 👋 Chi sei, 🧭 Cosa ti serve, 🏠 Rientro a casa e 🚌 Viaggio e parcheggio (solo se torni a casa), 📂 Cartella condivisa e 🧹 Valori iniziali (chiusi, si aprono con un tocco).
- Sul computer le finestre restano al centro, come prima.

## 24. 🧰 XMDO

Se nella riga 2 del file dei turni c'è l'intestazione **XMDOs** (o «XMDO»), l'app legge i nomi sotto, nella riga 3 (per
esempio Giuseppe Mendola, Mauro Vitale).
- **Copertura**: valgono come gli OTR. Per un UTR un XMDO in **PM o CS** copre il PM o il CS che lasci: niente «!» e nel
  riquadro del giorno «✅ Coperto da 🧰 XMDO Mendola (PM), Vitale (CS)». AM e notti restano coperti solo dagli UTR; un OPS L3
  si confronta solo con gli L3. I consigli seguono la stessa regola.
- **Dove li vedi**: riquadro del giorno; «👥 Con te» (la riga 🧰 XMDO); 🏖️ Ferie e ROL (colonna Copertura); Excel (le colonne
  XMDO da vedere e 🧰 nella copertura PM o CS); CSV (colonna «Copertura XMDO», o «Copertura OTR e XMDO» se il file ha tutti e due).
- Gli XMDO non si scelgono in «Chi sei».
- **Dati già salvati** (sul dispositivo o nel cloud): non hanno il gruppo XMDO, si aprono come prima e senza errori. Gli XMDO
  compaiono quando ricarichi il file dei turni.

## 25. 👆 Gesti sul telefono

Sul telefono e sul tablet l'app risponde al dito come un'app del telefono. Con il mouse, sul PC, tutto resta come prima.
- **Toccare fuori per chiudere**: un tocco sulla parte scura intorno a una finestra (⚙ Regole, ⚙ Quanto maturi, 💶 Spese,
  ☁ Cloud) la chiude. Sul telefono in verticale le finestre prendono tutto lo schermo e non c'è una parte scura: lì si
  tirano giù (punto dopo). Il riquadro del giorno si abbassa con un tocco **sullo stesso giorno** o su un punto vuoto fuori
  dal riquadro; un tocco su **un altro giorno** lo cambia, come prima.
- **Tirare giù per chiudere**: prendi il riquadro del giorno dalla lineetta grigia in alto, o una finestra dal titolo (anche
  lì ora c'è la lineetta), e tiralo giù. Oltre un quarto della sua altezza, o con un colpo veloce, si chiude; se lo lasci
  prima torna al suo posto. Va anche dal contenuto, ma solo se è già in cima: se il contenuto è sceso, il dito lo fa scorrere.
- **Mese ingrandito**: scorri di lato, verso sinistra per il mese dopo e verso destra per quello prima. Sul telefono tiralo
  giù per tornare all'anno.
- **Più giorni insieme**: tieni il dito fermo su un giorno per mezzo secondo (su Android il telefono vibra appena), poi
  muovilo: si scelgono tutti i giorni dal primo a quello sotto il dito, anche su più settimane, anche nel mese ingrandito;
  vicino al bordo alto o basso l'anno scorre da solo. Se muovi il dito subito l'anno scorre come sempre.
- **Vibrazione leggera** quando applichi un consiglio, quando segni ferie e ROL approvate (o di nuovo da approvare) e quando
  un gesto va a segno. Solo su Android: l'iPhone non fa vibrare le pagine web.
- Il tasto indietro, ✕ ed Esc chiudono come prima. Con «Riduci movimento» acceso nel telefono i gesti funzionano uguale,
  senza animazioni.
- Non c'è lo scorrimento di lato tra le schede in basso: si confonderebbe con lo scorrimento del calendario.

## 26. Scorciatoie dell'icona (il «widget» che si può avere)

Un'app installata dal browser non può mettere widget nella schermata Home. Può avere **scorciatoie**:
- **Android**: tieni premuta l'icona di Turni e scegli **Oggi**, **Consigli** o **Ferie e ROL**. Una scorciatoia si può
  anche trascinare nella schermata Home, come un'icona a sé.
- **Windows** (app installata con Chrome o Edge): tasto destro sull'icona nella barra delle applicazioni o nel menu Start.
- **iPhone**: non ci sono, iOS non le dà alle app web.
- **Oggi** apre l'📅 Anno con il giorno di oggi scelto e il suo riquadro aperto, come un tocco sulla riga **📍 Oggi** (passo 31;
  se oggi non è nell'anno del file, apre l'Anno e basta). **Consigli** e **Ferie e ROL** aprono quelle schede (senza 💡 Consigli nel tuo profilo, l'Anno). Vanno anche
  senza rete e anche con l'app già aperta.
- Arrivano con questa versione: su un'app già installata compaiono quando il telefono o il PC aggiornano l'app (di solito
  nei giorni dopo, aprendola con internet).

## 27. 📨 Ferie degli OPS L3 nella cartella condivisa (sul PC)

Chi usa l'app con la cartella condivisa collegata vede nel 📊 Excel le ferie ✅ approvate che gli OPS L3 segnano nell'app, man
mano che le segnano. Serve la cartella collegata (passo 7) (o la squadra del ☁️ cloud, passo 30, anche sul telefono), quindi
Chrome o Edge sul computer: con la cartella l'app scaricata (il file `.html`) e quella installata fanno le stesse cose.

**Per un OPS L3: condividere le tue**
1. ☰ → **🔗 Cartella condivisa** → spunta **📨 Condivido le mie ferie con i colleghi**. Con la cartella collegata il browser
   chiede il permesso di scrivere nella cartella: rispondi sì.
2. L'app scrive nella cartella, dentro `turni-ferie-L3`, un file con il tuo nome: solo i tuoi giorni di ferie e di ROL interi
   ✅ **approvati**. Li vedono tutti quelli che usano l'app con la cartella. Nella squadra del ☁️ cloud (passo 30) gli stessi
   giorni vanno anche lì.
   - Le ⏳ **da approvare** restano solo tue: non vanno nel file. Una ferie entra nel file quando la approvi ed esce se togli
     l'approvazione o la ferie.
   - Niente motivi, viaggi, ore di ROL, spese o rientri.
3. Il file si aggiorna da solo poco dopo ogni tua modifica e a ogni controllo della cartella. Togli la spunta e il file va via.
4. Senza rete o senza il permesso di scrivere, ⚙️ Regole lo dice e l'app riprova al controllo dopo (🔄 Controlla ora chiede di
   nuovo il permesso).

**Le ferie dei colleghi**
- Un OPS L3 le vede nella colonna del collega: **FE 📨** dove il file dei turni ha ancora un suo turno. Contano come assenze
  nelle sue coperture: il «!» e i colleghi che lo coprono tengono conto che il collega è in ferie.
- Un UTR Manager, appena un OPS L3 condivide le sue, ha nel 📊 Excel anche le colonne degli OPS L3, solo da vedere, con le
  stesse **FE 📨**. I suoi numeri, il «!» e i consigli non cambiano.
- 🆕 = nuove; nell'📅 Anno c'è la riga «📨 N nuove ferie dei colleghi L3» («degli OPS L3» per un UTR), e **Sì, lo so** toglie
  il 🆕.
- Dove il file dei turni dice già FE non cambia niente.
- Sul telefono e nei browser senza cartella si vedono se il tuo account è nella squadra del ☁️ cloud (passo 30).

**Da sapere**
- I giorni ✅ li legge chiunque apra la cartella, come il file dei turni: la cartella va aperta solo alla squadra.
- Il file `.html` aperto dal disco e l'app installata collegano la cartella ognuno per conto suo: per condividere le tue ferie
  usane uno solo.
- Se in `turni-ferie-L3` ci sono `admin.pub.json` e `admin.key.json` (della versione di prima) si possono cancellare: l'app non li usa più.

## 28. 💡 Consigli che non allungano lo stesso rientro all'infinito

Con «2 giorni di lavoro e poi 1 di riposo» i consigli allungavano lo stesso rientro di 2 ferie alla volta: 5, 8, 11… giorni.
Ora:
- **Un rientro che ha già ferie o ROL** (del file, messe da te o da un consiglio applicato) si allunga solo se le ferie nuove
  portano almeno **3 giorni liberi in più ogni 2** (riposi, weekend, feste, chiusure), come «2 ferie → 5 giorni». 2 ferie per
  1 giorno di riposo non bastano: dopo «2 ferie → 5 giorni» quel rientro resta di 5 giorni.
- **Ogni rientro di un consiglio ha almeno 2 giorni liberi** oltre alle ferie e ROL: niente più «1 ROL → 2 giorni». «1 ROL →
  3 giorni» (un weekend più un ROL) resta.
- **Il titolo dice anche le ferie e ROL che il rientro ha già**, per esempio «1 ROL + 5 ferie già → 10 giorni».
- **✅ Applica tutti** usa gli stessi consigli. Sul file di prova applica proprio le 7 card: 110 giorni a Palermo (prima 113,
  con 1–10 gen fatto da due card una dopo l'altra e un «1 ROL → 2 giorni» il 7 dic).
- **⏱️ ROL che restano il 31/12** resta com'era: ogni giorno dà un giorno a casa in più e quelle ore a fine anno restano,
  quindi può allungare anche un rientro con ferie (vedi il titolo).

## 29. 🟨 Gli interim (nome in giallo nel file)

Chi ha il nome su sfondo giallo nella riga dei nomi fa quel ruolo per un periodo: è un interim. Da questa versione si vede e conta
come gli altri, in ogni gruppo: turni, coperture, consigli, 📊 Excel, 👥 Con te e CSV, così si capisce chi c'è quando chiedi le ferie.
- Il nome ha **🟨** davanti in 📊 Excel (con il mouse sopra «… · interim (in giallo nel file)»), in «👥 Con te» e nella riga del
  riquadro del giorno **✅ Coperto da 🟨 La Rosa (CS)**: chi ti copre lo fa per un periodo. Anche in 🏖 Ferie e ROL, dove decidi le
  ferie: «✅ coperto da 🟨 Rosa» sul periodo e sul giorno, «👥 🟨 Rosa, … nelle ore che lasci» con le ROL a ore. Nel CSV,
  nell'elenco degli scambi e in due righe del riquadro del giorno («👥 Colleghi: …» nei giorni che non lavori, «👔 OP MGR in
  notte: …») il nome è senza 🟨.
- Non compare mai in **👋 Chi sei?** né in ⚙️ Regole: non usa l'app. Su un dispositivo dove era già stato scelto resta com'era.
- «✍️ Ultima modifica di …» mostra anche il nome di un interim (passo 7).
- Il 🟨 viene dal colore del file: se non lo vedi, carica di nuovo il file dei turni (☰ → 📂 Carica il file dei turni, o 🔄 Controlla
  ora con la cartella collegata).

## 30. 👥 La squadra nel cloud: file dei turni e ferie ✅ su tutti i dispositivi

Ogni collega della squadra entra con il suo account, su PC e telefono, e trova da solo il file dei turni e le ferie ✅
approvate che gli OPS L3 condividono: niente da caricare, niente cartella. Ognuno ha il suo piano nel suo account e gli
altri non lo vedono. Le ferie e i ROL ⏳ da approvare restano solo nel piano di chi li mette.

**Per Francesco, una volta (console di Firebase, progetto `moneyflow-661e7`)**
1. **Regole**: Firestore Database → **Regole**. Togli il blocco di Turni di prima (`match /users/{uid}/turni/{doc} { … }`) e al suo
   posto incolla le righe di `firestore.rules` tra `// ---- Turni: inizio ----` e `// ---- Turni: fine ----`, dentro
   `match /databases/{database}/documents { … }`. Le regole dell'altra app restano come sono. **Pubblica**.
2. **Gli account**: Authentication → **Utenti** → **Aggiungi utente**: l'email del collega e una password provvisoria.
3. **Chi è nella squadra**: copia l'**UID utente** dell'account dalla tabella degli utenti. Firestore Database → **Dati** →
   **+ Avvia raccolta** → ID raccolta `turniAmmessi` → ID documento: incolla l'UID → campo `nome`, tipo *string*, valore il nome
   del collega (serve solo a te) → **Salva**. Per gli altri: apri `turniAmmessi` → **+ Aggiungi documento**. Metti anche il tuo account.
4. **Chi manda il file a tutti**: nel tuo documento di `turniAmmessi` aggiungi il campo `file`, tipo *boolean*, valore `true`. Il file
   che la tua app legge dalla cartella condivisa va da solo a tutta la squadra. Uno che carichi a mano va solo se, su quel
   dispositivo, rispondi **Sì, mandalo** alla domanda **👥 Lo mando alla squadra?**; con **No, solo qui**, chiudendo la domanda o
   non rispondendo resta solo lì. Per questo puoi dare `file: true` a ogni collega che ha la cartella collegata sul PC, per quando
   non ci sei: una sua bozza o copia personale caricata a mano non va agli altri senza il suo «Sì». Vale da quando la sua app è
   aggiornata: una copia vecchia dell'app manda ancora anche il file caricato a mano.
5. **Pubblica la cartella `pwa` dove la pubblichi adesso, allo stesso indirizzo**: <https://paolos74.github.io/Turnistica/>, il
   repository GitHub `Turnistica` (il `firebase-config.js` dello zip è già il tuo). Non mettere mai nel repository il file dei turni
   `.xlsx`, i CSV o le copie del piano: l'indirizzo è pubblico.
6. Apri l'app sul PC con la cartella collegata e accedi: ☰ → ☁ Cloud dice **👥 Sei nella squadra**.
7. Manda a ogni collega l'indirizzo dell'app, la sua email e la password provvisoria.

Togliere qualcuno: cancella il suo documento in `turniAmmessi` (e, se vuoi, disattiva l'account in Authentication → Utenti). Da lì
non legge più niente della squadra; il suo piano resta suo.

**Per un collega**
1. Apri l'indirizzo dell'app sul telefono e sul PC; se vuoi installala (passo 3).
2. Tocca **Accedi al cloud** (o ☰ → ☁ Cloud) e scrivi l'email e la password che ti ha dato Francesco. **Password dimenticata?** ti
   manda l'email per cambiarla.
3. Il file dei turni arriva da solo. Rispondi a **👋 Chi sei?** e a **🧭 Cosa ti serve?** (una volta sola).
4. Sugli altri tuoi dispositivi accedi con lo stesso account: arriva anche il tuo piano.
5. **OPS L3**: ☰ → 🔗 Cartella condivisa → **📨 Condivido le mie ferie con i colleghi**. Le ferie ✅ approvate e i ROL di un giorno li
   vedono i colleghi della squadra, anche sul telefono; le ⏳ restano tue.

**Da sapere**
- **Chi ha cambiato il file**: quando arriva un file nuovo, ognuno vede i suoi giorni cambiati e ✍️ chi ha salvato il file
  (passo 7), anche sul telefono e anche un OPS L3: il nome viaggia dentro il file della squadra. Il `by` del documento
  `turniSquadra/file` è un'altra cosa: è l'account che l'ha mandato al cloud (di solito il tuo).
- **Vince il file più nuovo**, per la data del file `.xlsx`. Un file più vecchio di quello della squadra non lo prende nessun
  dispositivo, né dalla cartella né caricato a mano, e l'app lo dice. Per rimettere un file più vecchio aprilo in Excel e salvalo:
  diventa il più nuovo.
- Solo un account con `file: true` manda il file a tutti: quello della cartella da solo, quello caricato a mano solo dopo «Sì» su
  quel dispositivo. Il file che carica a mano un collega senza `file: true` resta sul suo dispositivo.
- **Hai risposto No e poi vuoi mandarlo**: caricalo di nuovo a mano e rispondi **Sì, mandalo** (🔄 Sincronizza ora non lo manda).
  Se nella cartella arriva lo stesso file, va da solo. La domanda c'è solo quando l'app sa già che sei nella squadra: un file
  caricato prima di accedere al cloud resta sul dispositivo finché non lo ricarichi. Sugli altri tuoi dispositivi l'avviso dei
  cambi arriva lo stesso (è nel tuo piano) e dice **📱 Qui c'è ancora il file di prima**.
- **Un account fuori dalla squadra** (non in `turniAmmessi`, anche uno che si è registrato da solo nell'altra app): ☁ Cloud dice
  **👥 Questo account non è nella squadra** con il suo codice (UID). Il suo piano si salva come prima; il file della squadra e le
  ferie dei colleghi no.
- Per chi è nella squadra non c'è più «Salva nel cloud anche il file dei turni» (passo 8): il file arriva dalla squadra.
- La cartella condivisa sul PC va come prima. Le ferie 📨 della cartella (di chi usa ancora `Turni-2027.html`) e quelle del cloud si
  vedono insieme; per ogni collega vale la più recente.
- **Gratis**: Firebase resta nel piano Spark, senza carta e senza Blaze; servono solo Authentication (email e password) e Firestore.
  Per 20 persone con 2 dispositivi la stima è circa 5.500 letture su 50.000 al giorno, 350 scritture su 20.000, meno di 25 MB su
  1 GiB e circa 2,6 GB su 10 GiB al mese di traffico (dipende da quanto è grande il file dei turni). Se una quota finisce il cloud
  si ferma, **senza costi**: letture e scritture ripartono verso le 9 del mattino (la mezzanotte della California), il traffico il
  mese dopo. Intanto l'app va sul dispositivo; quando il cloud torna, ☁ → 🔄 Sincronizza ora. I numeri veri sono in Firestore
  Database → **Utilizzo**.
- **Chiave API con restrizioni**: se in Google Cloud console → API e servizi → Credenziali la tua chiave ha restrizioni «Referrer
  HTTP», aggiungi l'indirizzo attuale dell'app, `https://paolos74.github.io/*`, se no l'accesso al cloud non va.
- **Regole dell'altra app**: le regole di Firestore si sommano. Se tra quelle dell'altra app c'è un blocco che apre tutto il
  database a chiunque abbia fatto l'accesso (per esempio `match /{document=**} { allow read, write: if request.auth != null; }`),
  vale anche per i documenti di Turni e la squadra non serve più a niente: restringilo alle raccolte dell'altra app.

## 31. 👥 Tutti in Excel, 👋 Chi sei, 📍 Oggi, 💬 commenti e orari giusti

**📊 Excel: tutti vedono tutti.** Prima il tuo gruppo (le tue caselle si cambiano, «(tu)»), poi l'altro tra UTR MANAGER e OPS L3,
poi OP MGR, OTR e XMDO, e alla fine la copertura del tuo gruppo («Copertura UTR» o «Copertura L3»: conta chi può coprirti).
Sul telefono è uguale: la griglia scorre di lato, la data resta ferma e si apre sulla tua colonna. Le caselle degli altri gruppi
sono solo da vedere: toccarle non sceglie niente (se hanno un commento, lo dice).

**🟨 Interim.** Si vedono e contano, con 🟨 davanti al nome (passo 29).

**👋 Chi sei.** Tra gli UTR Manager solo Francesco Paolo Schiavo e Jacopo Strino, come li scrive il file (anche «SCHIAVO
FRANCESCO PAOLO» o «Strino Jacopo»; una parola sola come «Strino» non basta), più tutti gli OPS L3; mai gli interim. Se nel file
non c'è nessuno dei due, l'elenco ha tutti gli UTR Manager, come prima. Un altro manager usa **✍️ Non sei qui?** (passo 9).
⚙️ Regole → «La tua colonna nel file» ha gli stessi nomi, più quello già scelto.

**📍 Oggi.** La prima riga della colonna a destra (sul telefono la prima sotto la barra in alto) dice che giorno è e cosa fai,
senza toccare il calendario:
- «📍 Oggi mar 1 giu · ☀️ AM 06–14» (🌇 per il PM, 💼 per CS e gli altri turni);
- «📍 Oggi dom 10 gen · libero · 🌙 stanotte alle 23:30 attacchi la notte»: un giorno libero che finisce con una notte non si
  confonde con un riposo (con la NSa «alle 23»);
- «🌙 notte fino alle 07:30», «🏖️ ferie ✅» (⏳ se da approvare), «⏱️ ROL ✅», «⏱️ PM, esci alle 19:30 (ROL 3 h)», «🔒 chiuso ·
  2 Giugno», «✈️ Giappone»;
- « · 💬» in fondo se il file ha un commento sulla tua casella di oggi (il testo con il mouse sopra).

Segue il tuo piano (ferie, ROL, scambi, chiusure). Toccala per aprire il giorno di oggi, come la scorciatoia **Oggi** (passo 26).
A mezzanotte, con l'app aperta, passa al giorno dopo; tornando nell'app un altro giorno anche. Fuori dall'anno del file non c'è.

**💬 I commenti del file.** Le note e i commenti di Excel sulle caselle dei turni (una persona, un giorno), con le risposte:
- nel riquadro del giorno, sotto il turno: **💬 Nel file: esce alle 12:00 · di Mario Rossi**, le risposte sotto con «↳»;
- nel riquadro di un collega (toccando la sua casella in 📊 Excel) i suoi;
- in 📊 Excel un **angolo in basso a destra** della casella, del colore del testo, con il commento nel suggerimento; un tocco (o un
  clic) su una casella solo da vedere lo scrive in basso;
- un commento nuovo, cambiato o tolto su un **tuo** giorno è una versione nuova del file: arriva dalla cartella e dalla squadra e
  va nell'avviso 📂 con l'angolo prugna, finché non premi «Sì, lo so» (passo 7). Quelli dei colleghi si aggiornano senza avviso.

Non si leggono i commenti sui titoli, sui nomi, sui conteggi, sulla colonna Note e sulle date. Un commento lungo si vede fino a
300 caratteri, al massimo 5 per casella.

**🕐 Gli orari giusti.** Ogni orario sullo schermo viene dagli orari dei codici: AM7 06–13, PM7 14:30–21:30, NS 23:30–07:30, NS7
23:30–06:30, NSa 23–07 (anche «Nsa»), AM 06–14, CS 09–17, PM 14:30–22:30. Il riquadro del giorno dice «🌙 Notte · da dom 10 gen
alle 23:30 a lun 11 gen alle 07:30», il mese ingrandito «dalle 23:30 di dom», il giorno prima «▬ Stasera alle 23:30 parte la
notte». Ore, ROL a ore, 👥 Con te e le 11 ore di riposo usavano già questi orari. I codici come TRN e MAL restano senza orario.

**Da sapere**
- Nessun dato nuovo da salvare: i commenti e gli interim stanno dentro il file dei turni salvato, che resta sotto i 950.000
  caratteri anche con un commento su ogni casella. Nessuna regola di Firebase da cambiare.
- **Subito dopo l'aggiornamento** il file salvato non ha ancora i commenti. Sul PC con la cartella collegata l'app rilegge da sola,
  una volta, lo stesso file della cartella («📂 Letto … dalla cartella»), se ha i turni del file che hai: arrivano i commenti,
  senza avviso, e con la squadra il file va anche ai telefoni. Un file caricato a mano (anche sul telefono senza squadra) va
  caricato di nuovo: ☰ → 📂 Carica il file dei turni.
- Le copie dell'app di prima (il file `.html` vecchio, una PWA non ancora aggiornata) aprono i dati senza errori e li tengono,
  ma non mostrano commenti, 🟨, «📍 Oggi» e la nuova «Chi sei» (lì gli interim restano nascosti). Una versione che cambia solo un
  tuo commento lì è un avviso vuoto («Nessun tuo turno cambiato»), e su un account con un dispositivo vecchio e uno aggiornato la
  copia vecchia può contare due volte una versione con commenti («(2 volte)»): aggiorna l'app su tutti i dispositivi.

## Scelte fatte (per chi mantiene l'app)

- **Un solo sorgente**: `Turni-2027.html` (con `"pwa": false` resta il file da aprire con doppio clic). Questa cartella la genera `node tools/build-pwa.cjs`, che mette `"pwa": true`, il manifest, l'icona per iPhone e `firebase-config.js` (quello di `tools/firebase-config.mio.js`, o vuoto se manca: `--config` ne sceglie un altro), scrive `sw.js` e le icone e crea `Turni-PWA.zip`.
- **Manifest**: nome "Turni · ferie e ROL", nome breve "Turni", `display: standalone`, `orientation: any` (l'app ha anche la vista PC e tablet), `id` e `start_url` = `./` (vale in qualsiasi cartella del sito), `theme_color` `#ffffff` (la barra di stato finché la pagina non mette il suo colore: `meta theme-color` segue il tema, `#ffffff` chiaro, `#1f1f1d` scuro) e sfondo `#faf9f5`; le icone restano terracotta `#d97757`.
- **Icone**: calendario bianco su terracotta, 192 e 512 px, 512 px "maskable" per Android, 180 px per iPhone.
- **Cache**: l'app prima dalla rete e poi dalla cache (aggiornamenti all'apertura; la pagina si chiede alla rete come `no-cache`, così non torna una copia vecchia dalla cache del browser); `firebase-config.js` sempre prima dalla rete, così una configurazione nuova vale subito. I file del Firebase SDK si salvano in cache al primo uso: il cloud riparte anche offline. Le chiamate a Firebase Auth e Firestore non passano dalla cache.
- **Hosting**: GitHub Pages, <https://paolos74.github.io/Turnistica/> (https gratis, aggiornamento sullo stesso indirizzo). Manifest, scorciatoie e service worker usano indirizzi relativi (`./`), quindi l'app va anche in una sottocartella del sito. Netlify resta un'alternativa (passo 2).
- **Tasto ☁ Cloud**: ultima voce del menu ☰ (con il pallino di stato), più "Accedi al cloud" nella schermata iniziale di un dispositivo nuovo. Nessun tasto in più sulla schermata principale.
- **Rete**: l'app contatta solo il Firebase SDK (`www.gstatic.com/firebasejs/`) e i servizi Firebase, e solo con il cloud configurato. La cartella condivisa si legge sul PC, senza rete in più.
- **«Chi sei»**: `cfg.meOk` nelle regole salvate (anche nel cloud), `false` su un dispositivo nuovo o dopo regole illeggibili. Le regole salvate dalle versioni di prima hanno il nome ma non `meOk`: contano come scelta già fatta, così Francesco non deve rispondere. OP MGR non si sceglie: non ha un gruppo di copertura. L'elenco è quello di `TurniCore.whoTeams` (sotto, «👋 Chi sei: chi è in elenco»).
- **OPS L3**: stessa regola di copertura degli UTR dentro il gruppo di chi sei; i dati salvati dalle versioni di prima hanno già il gruppo L3 e i suoi codici, quindi un L3 si sceglie senza ricaricare il file.
- **Cartella condivisa**: `showDirectoryPicker` (Chrome ed Edge sul computer). Il collegamento sta in IndexedDB `turni_app_link`, solo su quel dispositivo; avvisi e storico in `cfg.fileLog`, la cartella vista dagli altri dispositivi in `cfg.fileLink`. Al massimo 30 versioni e 40 tuoi giorni per versione: 37,7 KB nel documento `state` nel caso peggiore, circa 40 KB con i nomi di chi ha salvato (80 caratteri al massimo per versione; il limite è 1 MB). Nessuna chiave localStorage e nessun campo Firestore nuovo.
- **✍️ Chi ha salvato il file**: `parseXlsx` legge `cp:lastModifiedBy` di `docProps/core.xml` (la parte che Excel riscrive a ogni salvataggio; `dc:creator` no, è chi l'ha creato) e lo mette in `data.savedBy` (`""` se il file non lo dice o non si legge). Non entra in `fileKey`: lo stesso contenuto salvato da un altro resta la stessa versione. `takeFile` mette `by` in fondo alla voce di `cfg.fileLog` con `TurniCore.authorOf`: il nome come lo scrive il file, al massimo 80 caratteri (dal giro dei sei punti anche quello di un interim, in giallo; prima no), niente `by` per un file letto da una versione di prima, `""` se il file non lo dice. È l'unico nome nello stato, uno per versione, mai per giorno. Con più versioni nell'avviso, quelle senza un nome da mostrare contano tutte in «N senza nome»: il nome di una versione non passa a un'altra. Sul telefono della squadra arriva dentro il `json` di `turniSquadra/file`. Nessuna chiave localStorage, nessun campo Firestore nuovo e nessuna regola cambiata; le copie vecchie ignorano `savedBy` e tolgono `by` quando riscrivono lo storico (`mergeLog` lo tiene da chi ce l'ha).
- **📂 Giorni cambiati segnati**: `TurniCore.changedDays(cfg.fileLog)` unisce le versioni non viste (`ack` 0) per giorno (prima della prima, dopo l'ultima, i segni dell'ultima, un passo per versione con il suo `by`): gli stessi giorni dell'avviso; un giorno tornato com'era senza segni non c'è. Il segno è `.chg-mark`, un triangolo in basso a sinistra (12 px, 13 sul telefono; 17 e 14 nel mese; 11 in Excel; 9 quando il codice lo tocca), `--c-chg` `#7d1259` con la piega `#ffffff` (scuro: `#ffb3e3` e `#141413`): almeno 3:1 su ogni colore di casella, con il riempimento o con la piega. Le barrette in basso partono dopo l'angolo (quella delle ore di ROL ha la parte del turno in `--f` e sui giorni segnati si misura sulla casella meno l'angolo); `fitCells` non nasconde mai 🔒, ☾ o il punto della festa per l'angolo, e il codice solo se tocca anche l'angolo piccolo. «Sì, lo so» è uno per tutti (un «visto» per giorno vorrebbe un campo nuovo nelle voci, che le copie vecchie toglierebbero riscrivendo lo storico). La stessa versione registrata da due dispositivi dell'account con file di prima diversi (dopo un «No» a un file caricato a mano) ha due id ma la stessa `lt`, la lettura del file (`TurniCore.versionOf`; dal giro dei sei punti conta solo `lt`, perché una copia di prima fa la chiave del file nuovo senza i commenti e questa con): `takeFile` non la registra se c'è già, `TurniCore.fileVersions` ne tiene una sola per l'avviso, i segni e lo storico (quella che parte dal file nuovo della versione prima), e `mergeLog` tiene tutte e due le voci ma dà a tutte e due il «Sì, lo so» dell'una (togliere una voce non basta: una copia vecchia dell'app la rimanderebbe ogni volta nel cloud). Niente di salvato in più: nessuna chiave localStorage, nessun campo Firestore, nessuna regola.
- **File nel cloud**: `cfg.cloudData` spento di base per chi installa adesso; una scelta già salvata resta; per la squadra non si usa (passo 30).
- **📨 Ferie degli OPS L3**: `cfg.share = null | { on, who }` nelle regole di sempre (in `KEEP`: ↩️ ↪️ e una copia riaperta non lo toccano; il `fp` delle versioni di prima lo toglie `migrateCfg`). File `turni-ferie-L3/<nome come nel file>.json` = `{ v: 1, name, year, days: [giorni ✅], at }`, scritto solo da un OPS L3 con la condivisione accesa; i giorni ⏳ non si scrivono mai. Lo legge chiunque abbia la cartella collegata (`TurniCore.readShared`): il blocco `pend` delle versioni di prima si ignora e la scrittura dopo del suo OPS L3 lo toglie; gli altri file della sottocartella non si leggono né si toccano. Le date dei colleghi stanno solo in memoria (`PEER`; `fd()` le conta nelle coperture di un L3, un UTR le vede nelle colonne OPS L3 dell'Excel e i suoi numeri non cambiano); in IndexedDB `turni_app_link` la chiave `seen` (i giorni già visti, per persona) per il 🆕. Con la squadra anche `turniFerie/{uid}` nel cloud, stessa forma; per collega vale il più recente (`at`). Nessuna chiave localStorage, nessuna libreria.
- **👥 Squadra**: documenti nuovi solo con il nome `turni…`, il resto del database non cambia. `turniAmmessi/{uid}` = `{ nome, file? }`, scritto solo nella console (le regole non lo fanno scrivere a nessun account); l'app legge solo il suo. `turniSquadra/file` = `{ v: 1, json, source, loadedAt, mod, size, by, device, savedAt }`, lo leggono gli account in `turniAmmessi` e lo scrive solo uno con `file: true`. `turniFerie/{uid}` = `{ v: 1, name, year, days, at }` (come il file della cartella), lo leggono gli account in `turniAmmessi` e lo scrive solo il suo. `users/{uid}/turni/state` resta il piano di ognuno. `mod` (la data del `.xlsx`) è anche nel file salvato, `turni_app_data_v1`: un campo in più, che `fileKey` e le copie vecchie non guardano. Vince `mod`, poi `loadedAt`; le regole rifiutano un `mod` più vecchio. `users/{uid}/turni/data` (`pushData`) solo per gli account fuori dalla squadra. Un file caricato a mano ha `hand: 1` nel file salvato (`turni_app_data_v1`, come `mod`), solo su quel dispositivo: `pushData` lo toglie, `takeFile` lo toglie a un file della cartella o del cloud, e `pushSquad` non manda il file, da nessun chiamante (file nuovo, accesso, riavvio, 🔄 Sincronizza ora), finché `askSquad` (chiamata solo da `loadFile`, non dal file della squadra) non ha il «Sì» per quel file (`fileKey`). Un file della cartella con lo stesso contenuto toglie `hand` e va alla squadra; un file caricato a mano uguale a quello che c'è già ne tiene lo stato. Nessuna chiave localStorage, nessun campo Firestore, regole uguali; le copie vecchie ignorano `hand`. Regole provate solo con il Firebase finto di `tests/pwa/`, non con quello vero.
- **ROL ed ex festività**: `cfg.rolMonth` resta ROL + ex festività (il vecchio valore unico) e `cfg.exfMonth` è la parte di ex festività; un mese della busta paga è `{ rol, exf }`, con `exf` solo se scritto. Così le copie vecchie leggono il totale giusto.
- **Turno scoperto**: `TurniCore.build(data, plan, cfg, raw, oggi)`; l'avviso finisce con l'approvazione (`plan.appr`, il campo di sempre) o dal giorno dopo.
- **ROL a ore**: `plan.rolh[giorno] = { h, at?, why? }` nel piano di sempre (dentro lo stato): `h` a passi di 0,5 da 0,5 al turno meno 0,5, `at: "s"` = a inizio turno, `why` ≤ 40 caratteri. L'approvazione è `plan.appr[giorno]`, come per le ferie. Nessuna chiave localStorage e nessun campo Firestore nuovo; le copie vecchie copiano il piano così com'è e tengono `rolh`.
- **Consigli in ordine di mese**: `TurniCore.byMonth(cards)` ordina per il primo giorno di ferie/ROL; `advise(data, plan, cfg, model, oggi)` e `suggestPlan(data, plan, cfg, oggi)` saltano le mosse da oggi in giù (senza `oggi` tutto l'anno, come prima). Il segno 🆕 vive solo in memoria (`ADV` nell'app): nessuna chiave localStorage e nessun campo Firestore nuovo.
- **Costo dei rientri**: `cfg.fare = null | { eur, ch: [{ d: "AAAA-MM-GG", eur }] }` nelle regole di sempre (anche nel cloud): nessuna chiave localStorage e nessun campo Firestore nuovo. `migrateCfg` lo pulisce (prezzi 0–9999 €, un cambio per giorno, al massimo 50, in ordine di data). Calcoli in centesimi: `TurniCore.tripCosts(model, cfg, oggi)` e `moveFare` per i consigli.
- **OTR**: il parser mette il gruppo nei `data.groups` (`{ id: "otr", label: "OTR", people }`, codici in `days[].x`, come L3 e OP MGR). `build()` aggiunge a `coveredBy` del PM lasciato gli OTR in PM o CS (`{ name, code, otr: true }`), solo per un UTR; `coverOf` (consigli) usa la stessa regola. I dati salvati di prima non hanno il gruppo: nessun cambio. Nessuna chiave localStorage e nessun campo Firestore nuovo.
- **Qui non torno**: `plan.stay = { "AAAA-MM-GG": true }` nel piano di sempre (senza giorni la chiave non c'è). Un blocco libero con un giorno segnato non è un rientro (`r.stayed`), vince su `plan.home`; `evalMove` e `fileDiff` fanno lo stesso. Le copie vecchie copiano il piano così com'è e tengono `stay`.
- **Parcheggio**: `cfg.park = null | { eur, ch }` (la forma di `cfg.fare`), chiave in più nelle regole di sempre; `plan.park = { "AAAA-MM-GG": { from?, to? ("AAAA-MM-GGTHH:MM"), eur? } }` nel piano, con la chiave in un giorno libero del rientro (vale la prima voce dentro il rientro). Periodi = ⌈(to − from) / 24 h⌉, ognuno al prezzo del giorno in cui inizia (o a `eur`). `TurniCore.parkSpan(t)` dà gli orari di base; `tripCosts` dà `parts: { leg, park }` e, solo con il parcheggio, `parkEur`, `periods`, `parkFrom`, `parkTo`, `parkOwn` per rientro. Le copie vecchie tengono le due chiavi (regole e piano si copiano così come sono) e non le contano.
- **CS lasciato**: `build()` mette `removed: "C"` e `coveredBy` (colleghi in CS, OTR in PM o CS) ma mai `uncovered`; `coverOf` resta solo AM, PM e notte.
- **Torno a casa segnato**: `plan.home = { "AAAA-MM-GG": true }` nel piano di sempre (senza giorni la chiave non c'è). Un blocco libero con un giorno segnato è un rientro (`trip.manual`) anche sotto `minDays` o dopo un turno non ammesso; `evalMove` fa lo stesso. Le copie vecchie copiano il piano così com'è e tengono `home`.
- **🔄 Aggiorna**: `build-pwa.cjs` scrive in `index.html` `"build": <impronta>` (le 10 cifre esadecimali alla fine del nome della cache in `sw.js`). L'app chiama `registration.update()` all'apertura, al ritorno (`visibilitychange`, al massimo ogni 10 s) e ogni 30 minuti; il service worker nuovo si installa e prende il controllo da solo (`skipWaiting`, `clients.claim`), poi alla domanda `"turni-build?"` risponde con il nome della sua cache. Se l'impronta non è quella della pagina compare il pulsante; Aggiorna = `location.reload()` (prima manda al cloud il piano se stava per farlo). Nessuna chiave localStorage e nessun campo Firestore nuovo. `#upd=1` mostra il pulsante (solo per prove e foto).
- **Spese in grafico**: i numeri sono quelli di `TurniCore.tripCosts` (`tot`, `parts`, `spent`/`todo`, `months`); il bus di ogni mese è la somma di `outEur + backEur` dei rientri di quel mese, il parcheggio il resto. Stili suoi (`.cbars`, `.cost-split`), non quelli di Ferie e ROL.
- **ROL che restano il 31/12**: nessuna regola nuova, nessuna chiave localStorage e nessun campo Firestore nuovo. `TurniCore.rolAdvice(data, plan, cfg, model, oggi)` → `{ now, end, spare, cards, rest, plan }`: `end` = ROL + ex festività il 31/12 dopo i consigli, `spare = end` (niente da parte), le card sono giorni di ROL con resa ≥ 1 e < `minEff`, il primo per data (così si usano man mano che maturano), fuori dai soggiorni delle card dei consigli e solo se non ne cambiano nessuna, una card per rientro; `plan` = tutte applicate («Applica i N giorni di ROL»). `suggestPlan` = solo i consigli. Il `cfg.rolKeep` che la versione c7d09e9 salvava (8 di base) resta nelle regole ma non conta più, anche se scritto a mano: quella versione non è mai uscita e senza il campo non si vedrebbe né cambierebbe.
- **Rientri sensati**: nessuna regola salvata nuova, nessuna chiave localStorage e nessun campo Firestore nuovo. `evalMove` dà anche `had = { fe, rol }`, le ferie e ROL che il rientro ha già fuori dalla mossa (c'è anche sulle card e sulle ⏱); `advise` scarta una mossa se il rientro ha meno di `FREE_MIN` = 2 giorni liberi oltre alle ferie e ROL, o se `had` non è zero e la mossa porta meno di `cfg.minEff` giorni liberi per ogni giorno di ferie o ROL (`gain − L ≥ minEff × L`). `adviceCards` sceglie la card di un soggiorno con giorni ÷ (ferie e ROL nuove + `had`). Le ⏱ (`moves(…, lost)`) restano fuori da questa regola.
- **Gesti col dito**: solo eventi touch, che il mouse non genera (per questo il PC resta com'era): `touchstart` passivo sul documento, `touchmove` non passivo solo su calendario, mese ingrandito, riquadro del giorno e finestre (altrove lo scorrimento non aspetta lo script), `touchend` per i tocchi fuori (con `preventDefault`, così il clic non arriva a quello che c'è sotto). Soglie: tocco fermo entro 10 px; pressione lunga 450 ms (o il `contextmenu` della pressione lunga di Android); chiude oltre ¼ dell'altezza (tra 80 e 180 px) o con un colpo ≥ 0,5 px/ms e ≥ 40 px (velocità sugli ultimi 120 ms); mese con ≥ 60 px di lato o un colpo ≥ 30 px. La direzione si decide al primo movimento: uno scorrimento non diventa un gesto. Vibrazione `navigator.vibrate(15)` solo con il dito come puntatore principale (`pointer: coarse`) e dopo un primo tocco (attivazione dell'utente: senza, Chrome scrive un avviso). Nessuna chiave localStorage e nessun campo Firestore nuovo.
- **Scorciatoie**: `shortcuts` nel manifest, URL `./?da=icona#tab=overview&sel=oggi`, `./?da=icona#tab=consigli`, `./?da=icona#tab=ferie`, icona `icons/icon-192.png`. `#sel=oggi` è un valore nuovo dell'aggancio `#sel=` (il giorno di oggi, se è nell'anno del file). L'app toglie l'indirizzo della scorciatoia appena letto (`history.replaceState`): con l'app già aperta Android ricarica la pagina solo se l'indirizzo cambia, e così la stessa scorciatoia toccata di nuovo è sempre un indirizzo diverso. Il service worker serve `index.html` anche con `?da=icona`, anche senza rete.
- **👋 Chi sei: chi è in elenco**: `TurniCore.WHO_MGR` = «Francesco Paolo Schiavo», «Jacopo Strino». `whoTeams(data, keep)` = `teams(data)` senza gli interim (`data.hide`), con gli UTR che `sameName` uno di `WHO_MGR` (nessuno → tutti gli UTR non interim, come prima), `keep` (il nome già scelto, in ⚙️ Regole) al suo posto nel file anche se interim; gruppi `{ id, label, people, more }`, `more` = qualche UTR non interim fuori elenco (allora c'è «✍️ Non sei qui?»). `whoFind(data, text)` = l'unico UTR o OPS L3 non interim che `sameName` il testo; se sono di più, l'unico con le stesse parole del testo in qualsiasi ordine («Maria Rossi» accanto ad «Anna Maria Rossi»); se no `null`. `sameName`: parole minuscole senza accenti né iniziali di una lettera; le stesse in qualsiasi ordine, o tutte quelle del nome più corto (almeno due) nell'altro. Per mettere un altro nome nell'elenco basta aggiungerlo a `WHO_MGR`; senza codice c'è «✍️ Non sei qui?». La scelta resta `cfg.me` / `cfg.meOk`; `meKnown` e «🧭 Cosa ti serve» guardano ancora `teams` (chi ha già scelto resta).
- **🟨 Interim**: `data.hide` dal parser, come nel giro dei gialli. `shownFor` non c'è più: `build`, `fileDiff`, coperture, consigli e CSV contano tutti; `authorOf` non filtra più. Nell'app `yel(p)` mette 🟨 nelle intestazioni di 📊 Excel, in «👥 Con te», nella riga «Coperto da» e in 🏖 Ferie e ROL (`periodCover` e `dayRow`, anche i nomi delle ore che lasci; testo che passa da `esc()`). I dati salvati dalle versioni di prima del giro dei gialli non hanno `hide`: niente 🟨 finché il file non si carica di nuovo.
- **📊 Excel con tutti**: `renderExcel` mette il tuo gruppo, poi l'altro tra UTR e OPS L3 (`th.l3col` / `th.utrcol`), OP MGR, OTR, XMDO, poi la copertura del tuo gruppo. Le caselle degli altri sono `td.code.ro` con `data-rp` / `data-rd` (quelle OPS L3 di un UTR anche `data-l3` / `data-l3d`, per le ferie 📨); non si scelgono.
- **💬 Commenti**: `parseXlsx` legge le relazioni del foglio scelto (Type che finisce con `/comments` e `/threadedComment`) e le persone del workbook (`/person`), in un suo try/catch (una parte illeggibile = nessun commento). `data.cm = { "AAAA-MM-GG": { "<nome>": [[testo, autore], …] } }`, sempre presente (`{}` senza commenti), solo caselle persona/giorno (righe dei giorni × colonne delle persone, in ordine); il commento con le risposte prima della nota, la nota segnaposto di Excel (`tc=…`) saltata; testo su una riga, il prefisso «Autore:» tolto quando è l'autore, al massimo 300 caratteri a nota, 5 note a casella e 300.000 caratteri di commenti a file (nel caso peggiore il file salvato ha 428.368 caratteri, sotto 950.000). `fileKey` aggiunge `{ cm }` solo se ci sono commenti: un file senza commenti tiene la chiave di prima. `fileDiff`: un tuo giorno cambiato solo nel commento è la voce `[giorno, turno, stesso turno, ""]` (nessun segno nuovo); i commenti dei colleghi non fanno voci e non contano in `n`; tra due versioni lette da questa versione (`cm` in tutte e due). `changedDays` dà `m: true` a quel giorno. Le copie vecchie tengono la voce (`migrateCfg` toglie solo i segni sconosciuti) e la mostrano come un cambio vuoto: «Nessun tuo turno cambiato» nell'avviso (il loro `changedDays` la toglie, `pendingNews` no), «mar 1 giu AM» nello storico. Dopo l'aggiornamento `readFolder` rilegge una volta per avvio (`LINK.cmTry`) lo stesso file della cartella quando il file salvato non ha `cm`, e lo prende solo se ha gli stessi turni (`fileKey` con `cm: {}` e lo `hide` di qui uguale a quella del file salvato: un file caricato a mano diverso resta); senza commenti `takeFile` gli mette `cm: {}` e non si rilegge più. Nell'app `cmOf`, `cmTxt`, `cmMark`; il testo del file passa sempre da `esc()` o da `textContent` (CM-SAFE lo prova con un commento scritto come HTML).
- **📍 Oggi**: `#todayLine`, un `<button>` primo figlio di `.summary-sidebar`; `renderToday()` dentro `renderOverview` con `textContent` e `title` (il testo del file non diventa mai HTML), nascosto fuori dall'anno del file. Un tocco = `openToday()`: scheda Anno, il giorno di oggi scelto, il mese ingrandito che segue, `todayInView()` (lo stesso scorrimento di `#sel=oggi`). `renderAll` arma un solo timer alla mezzanotte locale + 5 s (`armMidnight`), che ridisegna se oggi è cambiato; il ritorno nell'app è il `visibilitychange` di sempre. Niente di salvato.
- **🕐 Orari**: `timeTxt(code)` = `TurniCore.shiftTimes` per AM, CS, PM e notti (i turni W senza orario), scritto con `hhmm`; la notte nel riquadro del giorno e nel mese con l'inizio e la fine di `shiftTimes`, «▬ Stasera alle …» e «🌙 stanotte alle …» con l'inizio della notte del giorno dopo (con le ore di ROL a inizio turno, `part[0]`). «🔁 Cambia turno…» ha gli stessi testi di prima. Il motore non cambia.
- **Niente di nuovo da salvare** in questo giro: nessuna chiave localStorage, nessun documento o campo Firestore, `firestore.rules` uguale; commenti e interim viaggiano nel `json` del file (`data.cm`, `data.hide`).
