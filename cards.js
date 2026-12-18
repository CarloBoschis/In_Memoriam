/* ============================================================
   QUESTO È IL FILE DA MODIFICARE
   ============================================================

   Ogni canzone ha la sua card:

     titolo     il titolo grande della card. Se lo lasci vuoto,
                compare il nome della canzone.
     testo      scrivi tra i due accenti gravi ` `. Una riga vuota
                crea un nuovo paragrafo.
     immagini   metti i file nella cartella "immagini" e scrivi qui
                i nomi:  ["mare.jpg", "festa.jpg"]
                Con didascalia:
                [{ file: "mare.jpg", didascalia: "Estate 2019" }]

   Non toccare "id": è il codice che collega la card alla canzone.

   Per vedere una card senza ascoltare la musica apri
   index.html?card=12  (il numero è quello accanto alla canzone).
*/

const SITO = {
  playlist: "spotify:playlist:6uyaFC4liby9Ot8RsvjS01",

  // Mostra gli spazi vuoti da riempire. Metti false prima di pubblicare.
  segnaposto: true,

  // Card visibile prima che parta la prima canzone
  titoloIniziale: "Press play",
  testoIniziale: "Start the playlist in the Spotify player. Each song brings its own card.",
};

const CARDS = [

  // 1
  {
    id: "180MVaidIYWpB1MSYEv5BI",
    brano: "Dumb Ways to Die",
    artista: "Tangerine Kitty",
    titolo: "",
    testo: `Questa canzone (e gioco) è stato un pilastro dell'esperienza del liceo di tutta la nostra classe. Mi piace e l'ho scelta per tanti motivi:

- Primo non so in che modo io sia morto nel momento in cui starete questa canzone al mio funerale, ma ci sono probabilità che sia classificabile come un "DUMB WAY TO DIE" (lo spero).

- Secondo se ci pensate è un po' un jingle di 3 minuti. Tipo "Haribo è la bontà, che si gusta ad ogni età" perché è un messaggio di un sistema di metro... slay.`,
    immagini: ["Dumb.gif"],
  },

  // 2
  {
    id: "3SGP8It5WDnCONyApJKRTJ",
    brano: "Who Wants To Live Forever",
    artista: "Queen",
    titolo: "",
    testo: `La "death positivity" è qualcosa che ho cercato di far mia da molto molto tempo. Sono anni che seguo Ask a mortician (slay) e che pianifico il mio funerale e tuttavia una volta ogni tanto mi prende puro panico esistenziale dovuto dal fatto che la nostra vita abbia una fine. Al momento in cui sto scrivendo questo non so se ci sia qualcosa dopo, ma nel momento in cui lo leggerete al mio funerale invece lo avrò già scoperto... Dotatevi di una tavola Ouija e ve lo faccio sapere.`,
    immagini: [],
  },

  // 3
  {
    id: "2zYzyRzz6pRmhPzyfMEC8s",
    brano: "Highway to Hell",
    artista: "AC/DC",
    titolo: "",
    testo: `Devo davvero spiegare il significato di questa canzone? Se esiste sono lì.`,
    immagini: [],
  },

  // 4
  {
    id: "54CAG8n70kKVbFV6l1zF4G",
    brano: "Adiemus",
    artista: "Karl Jenkins, Adiemus",
    titolo: "",
    testo: `SLAY posso solo dire slay. Sento questa canzone e VEDO la foresta, SENTO il vento e voglio ballare come una sciamana. Che dire... AVATAR coded.`,
    immagini: ["Adiemus_3.jpg", "Adiemus_4.webp"],
  },

  // 5
  {
    id: "6FLwmdmW77N1Pxb1aWsZmO",
    brano: "Only Time",
    artista: "Enya",
    titolo: "",
    testo: `Enya si è ritirata dalle scene e fa musica dal suo castello con i suoi gatti... life goal. And WHOOOOOO CAN SAY WHERE THE ROAD GOEEEEES? Questa canzone non è un'esperienza auditiva ma un'esperienza multisensoriale che mi fa pensare a foreste, elfi, Galadriel, luce e fatine... spero di essere lì ora`,
    immagini: ["Adiemus_1.jpeg", "Adiemus_2.webp"],
  },

  // 6
  {
    id: "7HW5WIw7ZgZORCzUxv5gW5",
    brano: "Don't Go Breaking My Heart",
    artista: "Elton John, Kiki Dee",
    titolo: "",
    testo: `Ci sono due possibili significati per questa canzone:

- La dedico a tutti i bonazzi che non mi hanno mai ricambiato spezzandomi il cuore.

- Non so se sono morto di infarto ma slay.`,
    immagini: [],
  },

  // 7
  {
    id: "2JoH4WelznXZHJeWxu8ALt",
    brano: "Zadok the Priest",
    artista: "George Frideric Handel",
    titolo: "",
    testo: `Il crescendo... la campiness... lo slay... In questo momento del funerale vorrei che una pelliccia di ermellino fosse posta sul mio corpo insieme alla corona inglese... se non si può avere almeno una corona di carta please.`,
    immagini: [],
  },

  // 8
  {
    id: "2sCl0FFOzZSmYZs90zOpd1",
    brano: "Cups (Pitch Perfect’s “When I’m Gone”)",
    artista: "Anna Kendrick",
    titolo: "",
    testo: `When I'm gone... You're gonna miss me when I'm gone! In questo del funerale immagino che, se rispettate le mie ultime volontà, abbiate davanti a voi un bicchiere di plastica. Nel caso la mia sia stata una lunga malattia immagino che abbiate ricevuto il brief con abbastanza anticipo da permettervi di imparare perfettamente la coreografia e in questo momento stiate muovendo il bicchiere in perfetta sincronia. L'unica scusa per cui potrei non perseguitarvi è se la mia è stata una morte improvvisa. In questo caso, e solo in questo caso, siete giustificati a non essere perfettamente sincronizzati, ma dovete comunque provare! Idealmente sul palco al momento c'è Anna Kendrick che vi guida nella performance, con tutto il cast di Pitch Perfect (1 si intende) che le fa da coro.`,
    immagini: [],
  },

  // 9
  {
    id: "2374M0fQpWi3dLnB54qaLX",
    brano: "Africa",
    artista: "TOTO",
    titolo: "",
    testo: `Quando ero al liceo il nostro caro educatore (Scavo) ci ha fatto sentire una versione di Africa fatta da un coro e facendoci così questa canzone. Mi è piaciuta fin da subito: è un meme che vuoi cantare a pieni polmoni fino a sgolarti.`,
    immagini: ["Africa.jpeg"],
  },

  // 10
  {
    id: "33LC84JgLvK2KuW43MfaNq",
    brano: "My Heart Will Go On",
    artista: "Céline Dion",
    titolo: "",
    testo: `Nel caso dovessi essere morto prima di Celine Dion sappiate che mi aspetto che sia lei a cantarla al mio funerale. E voglio anche che Chris Evans prenda il mio cadavere e mi abbracci tipo Leo e Kate Winslet con un mega ventilatore che ci smuove i capelli.`,
    immagini: ["Titanic.jpg"],
  },

  // 11
  {
    id: "0gcjc7Vt5xtcfmJgf6g2IO",
    brano: "When You Say Nothing At All",
    artista: "Ronan Keating",
    titolo: "",
    testo: `Questa canzone è la colonna sonora di Notting Hill, la commedia romantica migliore della storia. In oltre è anche legata ad una mia core memory completamente inutile: mi ricordo una pubblicità di canale 5 di un ciclo di commedie romantiche con il ritornello di questa canzone di sottofondo e il mio fagass che sperava che arrivasse la pubblicità perché sentiva il drama e lo struggimento amoroso nel profondo del suo cuore.`,
    immagini: [],
  },

  // 12
  {
    id: "3N25RDKNufh7Sz8v7fwtUP",
    brano: "Keep Yourself Alive",
    artista: "Queen",
    titolo: "",
    testo: `Keeping myself alive è stata una challenge per tutta la mia vita. Tra le volte in cui la depressione mi prendeva fortissima e passavo le giornate in preda ad attacchi di panico (sto guardando te inverno 2021) e i momenti in cui semplicemente non è che ne avessi particolarmente voglia. Vorrei che almeno mi sia riconosciuto averci provato ed esserci riuscito (a meno che voi non siate qui oggi riuniti in seguito al mio suicidio, in questo caso LOL).`,
    immagini: [],
  },

  // 13
  {
    id: "4JGKZS7h4Qa16gOU3oNETV",
    brano: "Dreams",
    artista: "The Cranberries",
    titolo: "",
    testo: `Derry Girls. Non credo di dover spiegare molto altro. Scoperta l'anno in cui facevo il pendolare e avrei guardato la peggio merda (mi riferisco alla serie delle sirene spacciatrici) questa serie ha mantenuto il livello altissimo con cui era iniziata. Questa canzone sarà per sempre associata a quella serie e al bellissimo finale bittersweet che mi ha fatto piangere quando l'ho finita. Sweet suffering Jesus!`,
    immagini: [],
  },

  // 14
  {
    id: "6ORqU0bHbVCRjXm9AjyHyZ",
    brano: "Good Riddance (Time of Your Life)",
    artista: "Green Day",
    titolo: "",
    testo: `Per molto tempo questa canzone è stata la mia preferita. I Green Day sono stati il mio primo amore nella musica che non fosse conseguenza dei gusti dei miei genitori (quelli sono i Queen). Sono convinto che ci sia qualcosa di magico in questa canzone e nel modo in cui una band così brava a fare anthem punk rock sia riuscita a fare una canzone acustica (come me) cosi melanconica.`,
    immagini: [],
  },

  // 15
  {
    id: "20GNVIllZWk2vF8p6Cz7uP",
    brano: "Born Naked (feat. Clairy Browne)",
    artista: "RuPaul, Clairy Browne",
    titolo: "",
    testo: `We're all born naked and the rest is drag. Uno nessuno centomila. Il gioco delle parti. Tra tutti credo che RuPaul sia quello che lo ha spiegato meglio. La vita è una messinscena (pantomima per Alina) in cui la società costruisce ruoli, gerarchie e norme a cui dobbiamo sottostare. Ma è tutto finto!!! Vorrei dire che sono stato abbastanza anarchico da mandare tutto a fanculo ma purtroppo no... l'importante secondo me è essere consci che tutto quello che facciamo sia "Drag" e scegliere il tipo di drag "On purpose".`,
    immagini: [],
  },

  // 16
  {
    id: "3ve2mVR6BkXuNWfHVoA5yu",
    brano: "Dancing Lasha Tumbai",
    artista: "Verka Serduchka",
    titolo: "",
    testo: `In questo momento del mio funerale tutti voi dovete essere in piedi a cantare a squarciagola e ballare. Preferibilmente vestiti come le versioni techno-drag di contadine dell'est Europa. La canzone più iconica che sia mai uscita dall'Eurovision.`,
    immagini: [],
  },

  // 17
  {
    id: "6H7nDglS6xWpRidbhMwI2L",
    brano: "Here You Come Again",
    artista: "Dolly Parton",
    titolo: "",
    testo: `Tutti noi abbiamo una persona come quella che descrive Dolly in questa canzone. Qualcuno che ti fa star male, ti distrugge e poi ti lascia. E quando finalmente stavi iniziando a mettere insieme i passi torna e ti distrugge di nuovo. Nel mio caso era la mia capa (lol). Però il fatto che Dolly abbia cantato di una relazione di fatto tossica con delle note così dolci e una voce così pacata e sorridente dimostra che in fondo pure lei fosse sottona e pronta a ricascarci. Mood Dolly.`,
    immagini: [],
  },

  // 18
  {
    id: "5zr3mpLwwj1lKRC0ywtLhT",
    brano: "Better Get to Livin'",
    artista: "Dolly Parton",
    titolo: "",
    testo: `Una canzone magnifica in cui Dolly dimostra che oltre ad una bravissima cantante, attrice e filantropa era anche una grandissima filosofa. In questa canzone ti da consigli di vita che secondo me sono verissimi: "The day you're born you start to die, so d'na waste one minute of this life". Essere felici è anche una scelta conscia che dobbiamo fare ogni giorno, e quando il gioco si fa duro dobbiamo essere in grado di alzarci e andare avanti. QUESTO NON VUOL DIRE IN NESSUN MODO CHE MENTRE LA FACCIAMO NON CI POSSIAMO LAMENTARE. Sono inoltre convinto che questa canzone Dolly l'abbia dedicata a me. Quando diceva "I'm not the Dalai Lama but I'll try to offer up a few words of advice" era una chiara reference a me che sono il VERO Dalai Lama. Lei sapeva.`,
    immagini: [],
  },

  // 19
  {
    id: "0bYg9bo50gSsH3LtXe2SQn",
    brano: "All I Want for Christmas Is You",
    artista: "Mariah Carey",
    titolo: "",
    testo: `Ci sono tante cose che nella mia vita ho voluto per natale. Un anno quando ero piccolo (non ricordo l'anno esatto) volevo con tutto me stesso la pista delle hot wheels, quella con la testa di cobra in cima e i salti mortali "spezzati" lungo il tragitto. Non l'ho ricevuta. Ho ricevuto molte altre cose, ma come quel maledetto gatto nero della canzone, quanto è vero Iddio, quella pista non l'ho ricevuta. Non sono uno psicologo ma comunque sono dottore, e questo mi ha portato ad una teoria: se io avessi ricevuto la pista cobra delle Hot Wheels in questo momento io avrei la patente, sarei etero e non avrei la fobia dei serpenti. Credo che sia tutto riconducibile a quel natale.

Dopo questo aneddoto non mi rimane che dire che sono sempre stato un grande sostenitore del fatto che questa sia la canzone più natalizia mai creata. Brava Mariah.`,
    immagini: ["XMas.jpg"],
  },

  // 20
  {
    id: "7EZC6E7UjZe63f1jRmkWxt",
    brano: "Zombie",
    artista: "The Cranberries",
    titolo: "",
    testo: `Rieccoci con Dolores O'Riordan. Una volta mi sono visto un video di 35+ minuti su YouTube che analizzava questa canzone spiegando come la tecnica di canto che utilizza, simile allo Yodel, venga da un canto funebre irlandese. Mi sembra quindi perfetta per questo momento.`,
    immagini: [],
  },

  // 21
  {
    id: "3I69X9xlqNqAvX8BonwZ55",
    brano: "HUMUHUMUNUKUNUKUAPUA'A",
    artista: "Sharpay Evans, Lucas Grabeel, Disney",
    titolo: "",
    testo: `Questa canzone non la conoscevo io. Quando ho visto High School Musical 2 "ai miei tempi" su Disney Channel l'avevano tagliata. Sarà perché già all'epoca il mondo era troppo woke? Non lo so, sta di fatto che nel prime dei miei anni di Disney Channeler questa reference mi mancava. Tutto è cambiato, con mia enorme sorpresa, quando io e Chiara Alberti, quando all'epoca ancora mi-ci cagava, decidemmo di educare l'innocente Ottavia Robuschi. Otty non aveva mai visto la duologia (il 3 non è canon) e quindi io mi ero posto un po' tipo MOTHER walking children in nature che dovevo educare questa piccola fringuella. Fino a quando sulla TV (che senza di noi Chiara non avrebbe avuto) non compaiono Sharpey e Ryan con vestiti che potremmo definire hawaiani(?) a performare la canzone più bella dei due film. La mia vita è cambiata.`,
    immagini: [],
  },

  // 22
  {
    id: "5xRP5iyVdGglqlY4Vcjhkx",
    brano: "Sinnerman",
    artista: "Nina Simone",
    titolo: "",
    testo: `Questa canzone per me vuol dire due cose:

- Una sottospecie di panico quasi inebriante credo dettato dal mio upbringing cattolico e dai temi biblici della canzone (e forse anche dal pianoforte così incalzante)

- Un ricordo di Scavo, che al liceo ogni tanto ti urlava "Rock! What's the matter with you rock?!" E io ho realizzato solo anni dopo, durante l'uni, che era un verso di questa canzone. Purtroppo non ho mai avuto l'occasione di chiedergli conferma.`,
    immagini: [],
  },

  // 23
  {
    id: "5JBNuaqx20T8vH4Q44aflc",
    brano: "The Show Must Go On",
    artista: "Jim Broadbent, Nicole Kidman, Anthony Weigh",
    titolo: "",
    testo: `Le vostre vite (a meno che non sopravviva a tutti voi, nel qual caso nessuno leggerà questi messaggi) devono andare avanti anche se il vostro sole, la vostra stella, la vostra ragione di vita (IO) me ne sono andato.`,
    immagini: [],
  },

  // 24
  {
    id: "3Gl0Y21R2b5fPPxge18pTu",
    brano: "朋友",
    artista: "Wakin Chau",
    titolo: "",
    testo: `Credo che ci siano solo 27 persone al mondo (26 in realtà perché SenSen non è mai venuto in Cina con noi... 24 se consideri le due morte per me... qualcuna di meno se non sono il primo del liceo schiattare) che possono capire cosa questa canzone voglia dire: trauma, ricordi, gioventù, vergogna, stonatura ma soprattutto AMICIZIA <3.`,
    immagini: ["Cina_1.jpeg", "Cina_2.jpeg"],
  },

  // 25
  {
    id: "2gsVPLtbMeOb3QPEvEcvmW",
    brano: "傷心的人別聽慢歌",
    artista: "Mayday",
    titolo: "",
    testo: `Una bella canzone di cui avrei sempre voluto imparare le parole ma purtroppo sti cinesi parlano troppo veloci per le mie abilità e quindi rimarrà uno scioglilingua infattibile. "Le persone tristi non devono ascoltare canzoni lente", l'esperienza mi ha insegnato che è abbastanza vero, soprattutto se non vuoi che la depressione diventi ancora più profonda e poi ti ritrovi con il vinile di Adele sdraiato a terra sul tappeto a guardare il soffitto... Ma la parte migliore di questa canzone sono le 5 note finali... in cui scopri che è tutta una pubblicità della CocaCola.`,
    immagini: [],
  },

  // 26
  {
    id: "1HNvADmPBGAExeyIHkcJtd",
    brano: "Sparkle",
    artista: "RADWIMPS",
    titolo: "",
    testo: `Cosa ha significato per voi Your Name? Se me lo aveste chiesto quando ero in vita (cosa che purtroppo nessuno di voi ha mai fatto) direi che è quel film per cui ho pianto ogni volta che l'ho visto. E l'ho visto molte volte. Il mio terzo innamoramento con l'animazione (il primo è stato Nightmare Before Christmas, il secondo Il Castello errante di Howl e il terzo questo).

La prima volta che l'ho visto è stato prima della mia festa di laurea (quella del triennio, durante il covid). Ero a casa da solo quel giorno e mentre aspettavo di dovermi preparare ho deciso di guardare questo film. Peccato che siano poi arrivati i 9 minuti meglio animati della storia (quelli con Sparkle di sottofondo), peccato poi che Mizuha sia caduta e disperata abbia aperto la mano nella speranza di trovarci scritto il nome del ragazzo e invece vede che lui aveva scritto "Ti amo"... che dire, quando Riccardo Gnavi mi ha visto arrivare alla festa della MIA laurea ha chiesto "Tutto bene Carlo?" E io con gli occhi visibilmente arrossati dal pianto ho risposto "Sììììì, che bello mi sono laureato!".`,
    immagini: ["Sparkle.jpg"],
  },

  // 27
  {
    id: "1JaOUMmaSZlWfONvT4HTlg",
    brano: "In corpore sano",
    artista: "Konstrakta",
    titolo: "",
    testo: `2022, dopo la vittoria dei Maneskin l'Eurovision arriva a Torino. A quell'epoca devo ammettere ero molto ignorante sulla questione palestinese e quindi lo guardavo come un fan sfegatato nonostante la partecipazione di I*****e. L'atmosfera di quei giorni era bellissima, primo concerto di Cristina D'Avena, Torino piena di gente da tutta Europa. E poi sento questa canzone che sembra più un rito Wicca. Purtroppo non ha vinto e non c'è andata manco vicino, ma rimarrà sempre nel mio cuore come la canzone Lituana di Roger Smith.`,
    immagini: [],
  },

  // 28
  {
    id: "2knr7ikPt4l7bk92qS4ZXW",
    brano: "Euphoria",
    artista: "Loreen",
    titolo: "",
    testo: `IO ODIO LOREEN. Ha rubato la vittoria a Kaarja. Quindi IL MINIMO CHE POSSA FARE per farsi perdonare è esibirsi con questa canzone al mio funerale.`,
    immagini: [],
  },

  // 29
  {
    id: "0x4GMUtMeZAbti9fhDQnhj",
    brano: "Last Dance",
    artista: "Stefania",
    titolo: "",
    testo: `Chi mi ha conosciuto nella mia prima era Bippica sa che ho un rapporto conflittuale con il green screen. Credo che la persona che ha progettato l'iconica ma mal riuscita performance di Last Dance all'Eurovision 2021 avesse una capa tipo la mia che ha detto "Sì, ma noi abbiamo il VIrtUal StUDiO!!" E si sia così ritrovato a fare questa indimenticabile merda.`,
    immagini: ["LastDance.jpg"],
  },

  // 30
  {
    id: "3bNv3VuUOKgrf5hu3YcuRo",
    brano: "Someone Like You",
    artista: "Adele",
    titolo: "",
    testo: `Io al liceo sul 13 con la pioggia e le cuffiette che guardo fuori dal finestrino pensando alla caducità della vita, al fatto che la vita sia un pendolo tra dolore e noia... la classica esperienza di un closeted teenage gay.`,
    immagini: [],
  },

  // 31
  {
    id: "4i9UN9HBSScWWKRvkJGwdc",
    brano: "Don't Cry For Me Argentina",
    artista: "Patti LuPone",
    titolo: "",
    testo: `In questo momento del mio funerale il mio corpo sarà issato su un balcone da cui terrò questa performance. "Don't cry for me Argentina, the truth is I never left you". Anche voi non piangete (troppo) perché non vi lascerò mai... sarò sempre con voi... come uno spirito petulante che vi perseguita.`,
    immagini: [],
  },

  // 32
  {
    id: "1f0VlUeHwIUVa9xkFUCZ9I",
    brano: "Natalie's Rap",
    artista: "The Lonely Island, Natalie Portman, Chris Parnell",
    titolo: "",
    testo: `Questa canzone è un capolavoro e ho riflettuto molto se tenerla o meno. Da un lato la persona a cui si riferisce è una S******a, dall'altro ci sono dentro delle citazioni magnifiche che hanno fatto parte del vocabolario condiviso mio e di Ottavia per anni.`,
    immagini: [],
  },

  // 33
  {
    id: "1SZV0tumNCBKy3q4ntFPvn",
    brano: "Natalie’s Rap 2.0 (feat. Natalie Portman)",
    artista: "The Lonely Island, Natalie Portman",
    titolo: "",
    testo: `Ibidem`,
    immagini: [],
  },

  // 34
  {
    id: "72T5smavl9ONfOwI0gHf1A",
    brano: "You're Dead",
    artista: "Norma Tanega",
    titolo: "",
    testo: `What we do in the shadows è stato un altro di quei show che mi hanno cambiato la vita. Nadja è la persona che ho sempre sperato di diventare. E invece sono sempre stato più la "Girl in the village with a very small foot".`,
    immagini: [],
  },

  // 35
  {
    id: "6z5Yh7kOKeLjqIsNdokIpU",
    brano: "a thousand years",
    artista: "Christina Perri",
    titolo: "",
    testo: `Twilight era così brutto che ha fatto il giro. Non si può dire di tanti film. Ma dentro ci sono cose che mi hanno segnato:

- La gamba di Alice che si alza durante la partita di baseball

- Il filtro verde

- Emmet (I'm hornyyyyy)

Uno dei più bei complimenti che abbia mai ricevuto nella mia vita, e a cui ogni tanto mi capita onestamente di ripensare con gioia, è stato quando Anna, la sorella di Carlotta Valle, ha definito vedere Twilight con me come un'esperienza trascendentale.

Come dimenticare poi il giorno in cui abbiamo detto addio a Zia Marité, quando nel forno crematorio per l'ultimo addio, tra un discorso triste e l'altro, un violinista inizia a suonare questa canzone portandomi finalmente alle lacrime... dal ridere. Mia nonna e tutti gli altri parenti che mi guardano male e io che non riesco a trattenere le risate. Questa canzone è anche in onore della zia, così abbiamo qualcosa di simile al funerale.`,
    immagini: ["ThousandYears.jpeg"],
  },

  // 36
  {
    id: "4w1lzcaoZ1IC2K5TwjalRP",
    brano: "A Thousand Miles",
    artista: "Vanessa Carlton",
    titolo: "",
    testo: `WHITE GIRL DANCE. ORA.`,
    immagini: [],
  },

  // 37
  {
    id: "62hBYWGwzo2fb4THTsNnKA",
    brano: "Let Me Drown",
    artista: "Orville Peck",
    titolo: "",
    testo: `Orville, Orville, Orville, amore mio marito. Perché stai depresso? Ma non hai visto quanto sei bello ammamma? Idealmente al mio funerale deve esserci lui che la canta come un lamento di una vedova. Immaginate che slay lui con la maschera e le frange che diventano un velo da lutto.`,
    immagini: ["Drown.jpg"],
  },

  // 38
  {
    id: "3mUADKeXM3hiyScaII0NPL",
    brano: "Lafayette",
    artista: "Orville Peck",
    titolo: "",
    testo: `Il momento in cui ho sentito la voce profonda di Orville live al suo concerto che parte con "Hurry over and cry Lafayette" credo che sia stato OGGETTIVAMENTE uno dei momenti più felici (e sexy) della mia vita. E sì, come Martina e i video possono confermare, lui mi fissava e aveva occhi solo per me.`,
    immagini: ["Lafayette_1.jpeg", "Lafayette_2.jpeg", "Lafayette_3.jpeg"],
  },

  // 39
  {
    id: "5D9fWPC6JwA8SgksEpO0jC",
    brano: "Daytona Sand",
    artista: "Orville Peck",
    titolo: "",
    testo: `La mia canzone preferita dal 2022. Ricordo ancora che la prima volta in cui ho davvero sentito le parole è stata una mattina in cui stavo andando a lavorare. Il mio primo Stage da 20100. Stavo per svoltare in viale Coni Zugna quando parte con "I'm getting tired of this Earth, but they way some stones are better left unturned" parla di suicidio, e ho pensato "Mood".`,
    immagini: ["Daytona_1.jpeg", "Daytona_2.jpeg"],
  },

  // 40
  {
    id: "2rhkDqUHN8qheTE1vZf7T9",
    brano: "Unchained Melody",
    artista: "The Unrighteous Brothers, Paul Cauthen, Orville Peck",
    titolo: "",
    testo: `Ci sono tanti ricordi che associo a questa canzone. Innanzitutto i ricordi degli acuti di Orville, che riesce a passare dalla sua sexy vociona a delle vette altissime. Dal duetto promesso con Valla Cavalla ma purtroppo mai avvenuto, fino ai numerosi duetti con Martina  che rasentano la perfezione.`,
    immagini: [],
  },

  // 41
  {
    id: "2DSgsIY3ZCjx7DhMNRzsSS",
    brano: "American Eulogy: Mass Hysteria / Modern World",
    artista: "Green Day",
    titolo: "",
    testo: `Sì`,
    immagini: [],
  },

  // 42
  {
    id: "4wH29TM74O3788Kn1KzWuY",
    brano: "Homecoming",
    artista: "Green Day",
    titolo: "",
    testo: `ADORO Homecoming. Il fatto che, come molte canzoni di American Idiot, sia composto da diversi "Movimenti" è magnifico e non ce n'è nemmeno uno che dici PASS in questa canzone. In più ogni membro dei Green Day ha scritto uno dei movimenti.`,
    immagini: [],
  },

  // 43
  {
    id: "58KPPL1AdLHMvR2O2PZejr",
    brano: "Jesus of Suburbia",
    artista: "Green Day",
    titolo: "",
    testo: `Mi ricordo che un giorno stavo per andare in bagno perché mi stavo cagando addosso. Mia sorella entra in bagno al posto mio. Ho fatto in tempo a sentire tutto Jesus of Suburbia tra agonizzanti coliche prima che lei si desse una mossa ad uscire.`,
    immagini: [],
  },

  // 44
  {
    id: "5MqV2o7iLd0lNREZ7SYL05",
    brano: "Are We the Waiting / St. Jimmy",
    artista: "Green Day",
    titolo: "",
    testo: `Ammetterò che Are We The Waiting non è la mia canzone preferita, ma è un po' una metafora: The Waiting for St. Jimmy.`,
    immagini: [],
  },

  // 45
  {
    id: "3ZffCQKLFLUvYM59XKLbVm",
    brano: "Wake Me up When September Ends",
    artista: "Green Day",
    titolo: "",
    testo: `Evento canon della vita di ogni "emo" kid dei primi anni 2000.`,
    immagini: [],
  },

  // 46
  {
    id: "7HMz8o0m7ASQ3ImFPfhWTY",
    brano: "CORALINE",
    artista: "Måneskin",
    titolo: "",
    testo: `Questa canzone sarà per sempre associata alla magnifica performance che io e Martina abbiamo tenuto davanti alla porta rigorosamente chiuda di Ottavia mentre era malata di covid. Ottavia, proprio come Coraline, non riusciva a passare nemmeno da una misera porta, ma io so che la nostra performance l'ha salvata. Come la magia d'amore pichi pichi.`,
    immagini: ["Coraline.jpeg"],
  },

  // 47
  {
    id: "2hdy9Wt9qp7M7d0U3ossu2",
    brano: "If U Seek Amy",
    artista: "Britney Spears",
    titolo: "",
    testo: `Quando ero bambino avevo visto in tv un video musicale. Nel video una donna in lingerie iniziava a cantare / ballare, circondata da altra gente nuda. Dalla stanza da letto si dirigeva verso la porta di casa, e quando finalmente la raggiungeva ed usciva, BAM! Improvvisamente era la moglie di una nuclear family, di un politico.

Per anni ho cercato invano di scoprire quale fosse la canzone a cui apparteneva il video, e un giorno finalmente l'ho scoperto.`,
    immagini: [],
  },

  // 48
  {
    id: "4sOX1nhpKwFWPvoMMExi3q",
    brano: "Primadonna",
    artista: "MARINA",
    titolo: "",
    testo: `Io lo so che Electra Heart è una satira e critica agli stereotipi di donna creati all'interno di un sistema patriarcale, MA amooooo, era necessario farli così glamorous? `,
    immagini: [],
  },

  // 49
  {
    id: "6IbnUaczZBT34DhaD6S18F",
    brano: "Bubblegum Bitch",
    artista: "MARINA",
    titolo: "",
    testo: `La prima canzone di Marina che abbia mai sentito. Per la precisione avevo sentito un mashup con una canzone dei Panic! At the Disco come sottofondo di un AMV anime. La mia reazione: questa è la best shit che esista. Dio mi manca il 2012.`,
    immagini: [],
  },

  // 50
  {
    id: "5B8N5rPOmTVVGpuBMK2Vby",
    brano: "Teen Idle",
    artista: "MARINA",
    titolo: "",
    testo: `Il mio Roman Empire è Marina in una scuola elementare al pianoforte davanti ad una classe di bambini che suona mentre canta "Feeling super super super SUICIADAL!". Almeno una volta la settimana ci penso.`,
    immagini: ["TeenIdle.jpg"],
  },

  // 51
  {
    id: "75pQd26khpV9EMVBRIeDm6",
    brano: "To Be Human",
    artista: "MARINA",
    titolo: "",
    testo: `Come tutti quelli che sono cresciuti cristiani (cattolico nel mio caso), ho dei traumi irrisolti con la figura di Dio. Questa canzone li ha allo stesso tempo espressi e dall'altro lato li ha aiutati. "The missiles and the bombs sound like melodies gone wrong" o "And if there is a God, THEY'll know way it's so hard to be human". VOGLIO DIRE!! God come una they/them icon.`,
    immagini: [],
  },

  // 52
  {
    id: "4sT2hi5bgnG2ApK7Oq06QW",
    brano: "Savages",
    artista: "MARINA",
    titolo: "",
    testo: `Thomas Hobbes può fare una sega a Marina. "Homo homini lupus" il cazzo caro mio. "Underneath it all, we're just savages. Hidden behind shirts, ties, and marriages" E di nuovo si ritorna sul tema di born naked...`,
    immagini: [],
  },

  // 53
  {
    id: "6j0wBBAP3hMe4t1Ymj7GIe",
    brano: "Audition (The Fools Who Dream)",
    artista: "Emma Stone",
    titolo: "",
    testo: `Ci sono persone (o deficienti, che dir si voglia) che non hanno apprezzato questo film. Sarà che sono molto bianco (anche se sono cinese), ma io l'ho amato. Secondo me semplicemente la gente vuole essere troppo alternativa e non abbastanza White barista in LA named Kayleigh per capire che in realtà questa è una perfetta canzone per descrivere la spark creativa dietro all'essere umani: l'alcolismo.`,
    immagini: [],
  },

  // 54
  {
    id: "2bhlTBYNbS2vkHkI5pHfjC",
    brano: "That Unwanted Animal",
    artista: "The Amazing Devil",
    titolo: "",
    testo: `Non so esattamente di cosa parli la canzone. O meglio, parla chiaramente di due che scopano. Possibilmente di violenza domestica. Ma io non so perché ci ho sempre trovato molto senso dentro come metafora dei pensieri intrusivi e la depressione, but it could just be me.`,
    immagini: [],
  },

  // 55
  {
    id: "7zaqxj3IrAJn9giuUIrAVx",
    brano: "Farewell Wanderlust",
    artista: "The Amazing Devil",
    titolo: "",
    testo: `Non so cosa dire se non che il giorno in cui ho scoperto che Jaskier di the Witcher faceva musica al di fuori della serie è stato un giorno felice. Ma poi la scoperta del fatto che la facesse in un duo e che la sua voce si fondesse così perfettamente con quella della sua compagna... magia.`,
    immagini: [],
  },

  // 56
  {
    id: "4fUzp2GOfl5Cxfa4iB5H3o",
    brano: "Fair",
    artista: "The Amazing Devil",
    titolo: "",
    testo: `Slay`,
    immagini: [],
  },

  // 57
  {
    id: "5WqK8wfLZThVZ1Leu3HM3A",
    brano: "Inkpot Gods",
    artista: "The Amazing Devil",
    titolo: "",
    testo: `And to those gods, I will speak bluntly

"We've an accord, if you ever touch or harm him

Please, rest assured that you might not fear a man

But to a woman, by the end, you'll kneel and plea

'Cause I'm more than what my mum told me to be"

Letteralmente donna che sfida gli dei per il suo uomo. Valchiria. Mother.`,
    immagini: [],
  },

  // 58
  {
    id: "1VVyW3Dl9LaCAcPIhygo9A",
    brano: "On My Own",
    artista: "Samantha Barks",
    titolo: "",
    testo: `In tempi passati ascoltavo questa canzone ed ero io Eponine. Al liceo quando avevo delle crush immense per **********, ************, *********** e ********* ascoltavo questa canzone e sentivo molto il "On my own pretending that he's beside me". E dio quanto ho pianto.

In tempi più recenti invece mi capita spesso mentre sto costruendo case su the Sims. Allora inizio a fare una performance di hip sync per me e me soltanto che farebbe commuovere persino Michelle Visage e inizio a singhiozzare.`,
    immagini: [],
  },

  // 59
  {
    id: "5hyuqT3PwqSKtH1EUSST20",
    brano: "嘘",
    artista: "SID",
    titolo: "",
    testo: `So cosa dice? No. So le parole? No. La canto comunque? Sì.`,
    immagini: [],
  },

  // 60
  {
    id: "4OQq1bcP12GQQXJNupxqfR",
    brano: "again",
    artista: "YUI",
    titolo: "",
    testo: `La prima sigla del miglior anime di sempre. Resa ancora più iconica dalla scena in cui Winrie semplicemente non riesce a stare in piedi. Cogliona.`,
    immagini: [],
  },

  // 61
  {
    id: "7tToEN0pRgSgAprH9v99zF",
    brano: "RAY OF LIGHT",
    artista: "Shoko Nakagawa",
    titolo: "",
    testo: `L'ultima ending di FMAB. LE LACRIME.`,
    immagini: [],
  },

  // 62
  {
    id: "3O6uWEmwDlkT7EmucuRdvB",
    brano: "LET IT OUT",
    artista: "Miho Fukuhara",
    titolo: "",
    testo: `Questa è stata la prima canzone giapponese che abbia mai sentito in cui la cantante non aveva una voce che potremmo definire quasi in falsetto. Mi ha sempre colpito il timbro insolitamente profondo per essere Jpop. Ending preferita di FMAB.`,
    immagini: [],
  },

  // 63
  {
    id: "3x4378ztiLvFmm2nuzEI0C",
    brano: "The Cruel Angel's Thesis (Director's Edit Version)",
    artista: "高橋洋子",
    titolo: "",
    testo: `Non ho capito un cazzo della serie, però credo che sia oggettivamente una delle sigle più iconiche e riconoscibili della storia degli anime. Della serie che ti basta una nota per riconoscerla.`,
    immagini: [],
  },

  // 64
  {
    id: "6O7csPXBln7CihjbnwvZyy",
    brano: "Tokyo Fantasy",
    artista: "Alessandra M",
    titolo: "",
    testo: `La mia vita si misura in prima e dopo aver scoperto che la nipote del duce nel 1983 ha rilasciato un album musicale in giapponese. E la vita di molte delle persone che mi circondano si misura in prima e dopo che io gliel'ho detto. Semplicemente non resisto ha condividere la gioia di un album non ironicamente magnifico.`,
    immagini: [],
  },

  // 65
  {
    id: "7nduF0mP1S9t8cHJ2f5XOC",
    brano: "Jake's first flight",
    artista: "James Horner",
    titolo: "",
    testo: `Ormai lo sanno tutti. Avatar mi ha cambiato la via. Un giorno io troverò l'art director responsabile per aver modellato un alieno così smash e gli chiederò di officiare le mie nozze con Jake Sully. E anche la musica del primo film... il senso di libertà che ti da mentre vola per la prima volta... non ci sono parole se non Ma Eywa.`,
    immagini: ["Jake1.jpeg", "Jake2.jpeg", "Jake3.jpeg"],
  },

  // 66
  {
    id: "2djW6WBQHBeAfXLw63rMQz",
    brano: "Haircut",
    artista: "Jerry Goldsmith",
    titolo: "",
    testo: `Non sono sicuro del perché ho messo questa ma slay. Cioè, Mulan che si taglia i capelli.. serve altro? Oddio mentre scrivo questo ho appena avuto un flash della recita che la classe di cinese più grande della nostra aveva fatto su Mulan in cui Susanna faceva il padre di Mulan e urlava "Muuuuuuuulaaan"! Iconico.`,
    immagini: [],
  },

  // 67
  {
    id: "0PGphqsm6c5oD1fhEQyEwA",
    brano: "L'Ossessione Di Jack",
    artista: "Renato Zero, The Citizens of Halloween",
    titolo: "",
    testo: `Per un grandissimo periodo della mia vita ho pensato di tatuarmi "Non sforzarti di capirlo devi solo immaginarlo". Bella frase ma meglio di no.

Comunque ho sempre voluto riuscire a fare il ragno di carta come Jack ma non ci sono mai riuscito.`,
    immagini: [],
  },

  // 68
  {
    id: "1PJ5PjmNz8HsaUMnq9iEaO",
    brano: "Re Del Blu, Re Del Mai",
    artista: "Renato Zero",
    titolo: "",
    testo: `Questa la voglio dedicare alla mia compagna di cacca Giulia. "Re del blu, re del mai, non ho più dentro me quella voglia di terrone e di guai" cantavamo a scuola. E finalmente avevo trovato qualcuno che avesse il mio stesso autismo per questo film.`,
    immagini: ["Jack.jpeg"],
  },

  // 69
  {
    id: "2vFCKjGtHaPDfeUCzlNHOl",
    brano: "Cos'è",
    artista: "Renato Zero",
    titolo: "",
    testo: `Questa canzone la associo a 3 cose:

- La versione dei fall out boy

- Il Cambiamento climatico

- Il vine "The Fuck, the fuck is in the air, the fuck! There's white shit everywhere!"`,
    immagini: [],
  },

  // 70
  {
    id: "2ShO8VcINw1ixL59CoXNdo",
    brano: "Assemblea Cittadina",
    artista: "Renato Zero, The Citizens of Halloween",
    titolo: "",
    testo: `Iconica anche solo per "Fa pupù? Fa popò? Ha per caso un oblò?" Sono troppo io che spiego la teoria gender ai maschi basici.`,
    immagini: [],
  },

  // 71
  {
    id: "762B4bOcXF7I2Y8UlKTyTy",
    brano: "Chiquitita",
    artista: "ABBA",
    titolo: "",
    testo: `Mamma Mia è un altro di quei film che mi ha cambiato la vita. E l'immagine di Christine Baranski in piedi sulla schiena di Julie Waters sia stata una delle ultime cose che ho visto nel flashback della mia vita.`,
    immagini: [],
  },

  // 72
  {
    id: "6TvxPS4fj4LUdjw2es4g21",
    brano: "Slipping Through My Fingers",
    artista: "ABBA",
    titolo: "",
    testo: `Letteralmente la caducità della vita fatta a canzone. Non ho mai voluto figli anche per questo, non voglio vedere un coso che cresce e mi ricorda che sto invecchiando.`,
    immagini: [],
  },

  // 73
  {
    id: "4u7EnebtmKWzUH433cf5Qv",
    brano: "Bohemian Rhapsody",
    artista: "Queen",
    titolo: "",
    testo: `Che dire, il drama che Freddie Mercury metteva nelle sue canzoni è impareggiabile. In che senso hai fatto un'Opera Rock che prende elementi dell'opera tradizionale? Mi sarei dovuto accorgere prima del fatto che ero la Callas in base a quanto ero preso bene da sta canzone.`,
    immagini: [],
  },

  // 74
  {
    id: "5T8EDUDqKcs6OSOwEsfqG7",
    brano: "Don't Stop Me Now",
    artista: "Queen",
    titolo: "",
    testo: `"Tonight I'm gonna have myself a good time" è il mio augurio per tutti voi. Mentre il mio cadavere viene fatto volare sul pubblico tipo concerto di P!nk.`,
    immagini: [],
  },

  // 75
  {
    id: "4rDbp1vnvEhieiccprPMdI",
    brano: "Somebody To Love",
    artista: "Queen",
    titolo: "",
    testo: `Quando ero bambino in macchina avevamo un CD "Greatest Hits" dei Queen che era il mio preferito da ascoltare durante i viaggi lunghi. Ricordo che i Queen in copertina mi facevano un po' impressione tutti vestiti di nero con le giacche di pelle. Questa canzone però era la mia preferita e litigavo spesso con mia sorella perché lei voleva sempre sentire Bicycle Race di cui a me non fregava un tubo (ed era la numero 5) che veniva prima di Somebody to Love (la numero 10).`,
    immagini: ["Queen.jpg"],
  },

  // 76
  {
    id: "4U5LWQMcmumUfPMzo2UKBi",
    brano: "We Are The Champions",
    artista: "Queen",
    titolo: "",
    testo: `Let me just put this here... for the drama...`,
    immagini: [],
  },

  // 77
  {
    id: "4cIPLtg1avt2Jm3ne9S1zy",
    brano: "Killer Queen",
    artista: "Queen",
    titolo: "",
    testo: `Cuntageddon.`,
    immagini: [],
  },

  // 78
  {
    id: "0EWJ1KT2q3RdbdQIUYqZsp",
    brano: "Two Doors Down",
    artista: "Dolly Parton",
    titolo: "",
    testo: `Già amavo questa canzone quando l'ho scoperta. Poi la signora Dolly Parton ha deciso di collaborare con Netflix per produrre dei corti ispirati alle sue canzoni. Netflix ha poi deciso di fare una serie con Trixie e Katya che reagivano ai loro show, e queste due ci hanno regalato la frase "The whole hallway snella like cum" e io ho adorato ancora di più questa canzone.`,
    immagini: ["Doors.jpg"],
  },

  // 79
  {
    id: "5oheUEVCpJllnImTs5nNiS",
    brano: "Why'd You Come in Here Lookin' Like That",
    artista: "Dolly Parton",
    titolo: "",
    testo: `Letteralmente la canzone che io dedico ad Orville Peck. "Why'd you come in here lookin' like that, in your cowboy boots and your painted-on jeans. All decked out like a cowgirl's dreams".`,
    immagini: [],
  },

  // 80
  {
    id: "4w3tQBXhn5345eUXDGBWZG",
    brano: "9 to 5",
    artista: "Dolly Parton",
    titolo: "",
    testo: `I repubblicani (come tutti) la amavano. Ma questa canzone ci ha dato la prova che Dolly, anche se non si esponeva politicamente, era chiaramente una comunista. YAAAAAAAS.`,
    immagini: [],
  },

  // 81
  {
    id: "6ylAVPbjRQoNY0khgh63Jf",
    brano: "Fuck You",
    artista: "Lily Allen",
    titolo: "",
    testo: `Questa la voglio dedicare a tante persone su diversi livelli. Quelli a cui la vorrei dedicare di più in realtà sono persone non presenti qui al mio funerale. Perché oltre alla playlist ho fatto anche la blacklist.`,
    immagini: [],
  },

  // 82
  {
    id: "45hOioMDJktr86iKDHC8gr",
    brano: "Girlfriend",
    artista: "Avril Lavigne",
    titolo: "",
    testo: `Totale io che vado da un figo di turno per sedurlo e fargli lasciare la ragazza. Comunque la signora Avril poveretta non avrebbe dovuto registrare la canzone in tutte le lingue del mondo. Glielo dirò adesso che la raggiungo nell'aldilà.`,
    immagini: [],
  },

  // 83
  {
    id: "5xEM5hIgJ1jjgcEBfpkt2F",
    brano: "Complicated",
    artista: "Avril Lavigne",
    titolo: "",
    testo: `Quello che avrei voluto urlare in tante tante riunioni: "Why the hell do you go and make things so complicated?!"`,
    immagini: [],
  },

  // 84
  {
    id: "6naxalmIoLFWR0siv8dnQQ",
    brano: "Oops!...I Did It Again",
    artista: "Britney Spears",
    titolo: "",
    testo: `Signora Brittany Spears, lei non ha mai ricevuto il rispetto che si meritava e per questo le chiedo scusa a nome di tutta l'umanità.`,
    immagini: [],
  },

  // 85
  {
    id: "0SiywuOBRcynK0uKGWdCnn",
    brano: "Bad Romance",
    artista: "Lady Gaga",
    titolo: "",
    testo: `Una canzone della signora Gaga andava inserita anche se ero tentato di toglierla da quando è venuto fuori che è una S******a con il link per l'AI. Ero indeciso tra questa e You and I principalmente perché in You and I c'è quel bono colossale del suo ex ma poi sono andato su questa perché è più adatta al karaoke che dovete fare (sono principalmente versi).`,
    immagini: [],
  },

  // 86
  {
    id: "6Z0F3Mqj7tq1CBZo5qMlUg",
    brano: "The Best of Both Worlds",
    artista: "Hannah Montana",
    titolo: "",
    testo: `Quando ero bambino ho capito presto che non "era normale" che avessi pensieri impuri su Chris Evans nei Fantastici 4 e che forse avrei dovuto avere pensieri impuri su delle ragazze. Per questo ho iniziato artificialmente un'ossessione con Hanna Montana della serie "Oddio è così bella!!". Dentro di me ero sicuro di star ingannando tutti ma probabilmente dal fuori la situa era tipo "Look at this little faggot"`,
    immagini: [],
  },

  // 87
  {
    id: "0CJuLeZpCdqrqoCMXWZw8k",
    brano: "The Nutcracker: Waltz of the Flowers",
    artista: "Pyotr Ilyich Tchaikovsky",
    titolo: "",
    testo: `Tchaicussy`,
    immagini: [],
  },

  // 88
  {
    id: "7gwqbiFgNU1VddAK2XO5Wr",
    brano: "Swan Lake, Act 1: Waltz",
    artista: "Pyotr Ilyich Tchaikovsky",
    titolo: "",
    testo: `Tchaicussy`,
    immagini: [],
  },

  // 89
  {
    id: "2xizRhme7pYeITbH1NLLGt",
    brano: "Swan Lake, Act 2: Scene",
    artista: "Pyotr Ilyich Tchaikovsky",
    titolo: "",
    testo: `Tchaicussy`,
    immagini: [],
  },

  // 90
  {
    id: "6kHWawEbq5Vcyp8nSHhGjs",
    brano: "The Nutcracker: Russian Dance",
    artista: "Pyotr Ilyich Tchaikovsky",
    titolo: "",
    testo: `Tchaicussy ha CUNTdotto l'Orchestra Slayfonica`,
    immagini: [],
  },

  // 91
  {
    id: "5RX8T3EoTuXcybAxe6oPAw",
    brano: "Cha Cha Cha",
    artista: "Käärijä",
    titolo: "",
    testo: `L'ultima canzone Eurovision per cui abbia tifato e, purtroppo, come sempre quando tifo per qualcosa quella cosa è destinata a perdere. Però mi ha stimolato ad 1 anno di streak su duolingo per imparare il finlandese e mi ha portato a conoscere tante altre canzoni bellissime che senza di lui non avrei mai sentito. KIPPIS quindi.`,
    immagini: [],
  },

  // 92
  {
    id: "2XhuwL70EFtMKWWFeC4diK",
    brano: "Cicciolina",
    artista: "Erika Vikman",
    titolo: "",
    testo: `Ero in macchina in Norvegia con Ottavia e Eleonora. Avevo appena scoperto che Video Games non è originariamente di Trixie Mattel ma di Lana Del Rey. Ero distrutto. Cerco di consolarmi con Ruoska di Kaarja + Erika Vikman, poi mi incuriosisce Erika Vikman e mi chiedo "Chissà che altri canzoni ha fatto". Clicco sul suo nome e vedo: CICCIOLINA. E la parte migliore è che è una bellissima canzone. Erika ha ragione: "Non piangere per me Argentina, la vita è bella quando la vivi come Cicciolina".`,
    immagini: ["Cicciolina.JPG"],
  },

  // 93
  {
    id: "6H3Wa6hWR9DRMzMSd4pZkT",
    brano: "Make Your Own Kind Of Music",
    artista: "Cass Elliot",
    titolo: "",
    testo: `In questa vita non l'ho mai presa alla lettera perché, per nascondere il fatto che ero la reincarnazione della Callas, dovevo fingere una completa inadeguatezza musicale. Però, se non lo prendi alla lettera, un po' voglio pensare di essere riuscito a lasciare un'impronta che fosse mia, avere un mio stile unico e distinguermi... se non altro per le camicie.`,
    immagini: [],
  },

  // 94
  {
    id: "456WNXWhDwYOSf5SpTuqxd",
    brano: "Dog Days Are Over",
    artista: "Florence + The Machine",
    titolo: "",
    testo: `Idealmente adesso ci sarà Florence sul palco del mio funerale che, come a tutti i suoi concerti, vi dirà di mettere via il cellulare perché se siete impegnati a filmare non potete ballare e vivere il momento. Vi lascio questo messaggio per dirvi di non preoccuparvi di fare i video, la Fortiche è già stata ingaggiata per restituirvi una versione animata stile arcane di tutto il funerale in versione integrale. Quindi avete la possibilità di godervi il momento.

Io ho avuto la fortuna di assistervi due volte dal vivo ed è un'esperienza davvero magica. Ha una presenza scenica imparagonabile a chiunque. MOTHER!`,
    immagini: [],
  },

  // 95
  {
    id: "5wbN8wztvxqI5jsgrFDuM2",
    brano: "Too Little, Too Late",
    artista: "Orville Peck",
    titolo: "",
    testo: `Quando ero al suo concerto ad un certo punto ha detto "Adesso voglio farvi sentire una canzone che non ha ancora sentito nessuno". Chiaramente lo stava facendo perché mi aveva visto nel pubblico e voleva farmi un regalo speciale. E speciale è stato: anteprima di Too Little, Too Late a giugno, il 24 Luglio la rilascia e in meno di metà dell'anno diventa la mia canzone più ascoltata di quell'anno. 

So che è molto stupido, ma con il fatto che quella sera ce l'ha fatta sentire in anteprima ho sentito un rapporto speciale con questa canzone.`,
    immagini: [],
  },

  // 96
  {
    id: "6gwHZtCuKWycRdgyBGsIlj",
    brano: "Already Gone",
    artista: "Orville Peck",
    titolo: "",
    testo: `Orville spesso che balla con i pantaloni della tuta grigia. BASTA.`,
    immagini: [],
  },

  // 97
  {
    id: "5tVzG4tw3M9VLkcQ0fOtgF",
    brano: "夕陽之歌",
    artista: "Anita Mui",
    titolo: "",
    testo: `Una sera ero nella nuova casa con Edoardo, stavamo aspettando Ottavia che nonostante fosse praticamente vicina di casa era costantemente in ritardo... e allora come tutti i bravi gay abbiamo iniziato a guardare video musicali. Siamo partiti dalla canzone della vecchia cinese che fa "Yue Lai Yue Hao". Molto bella non c'è che dire, ma poi YouTube mi suggerisce tra i consigliati un video nella cui preview c'è una donna con una specie di velo da sposa in testa. Clicco e il mio mondo è cambiato. Anita Mui, cantante, attrice, filantropa, modella... MOTHER.`,
    immagini: [],
  },

  // 98
  {
    id: "7zxikeAavSLQVGocbK2nau",
    brano: "I'll Believe in Anything",
    artista: "Wolf Parade",
    titolo: "",
    testo: `Per capire cos'abbia voluto dire Heated Rivalry nel 2025 dovevate esserci. Soprattuto la sensazione di guardare l'episodio 5 sdraiato sullo stesso letto della vostra adolescenza. Quella passata a cercare di nascondere di essere gay per intenderci.`,
    immagini: [],
  },

  // 99
  {
    id: "0nZthMzXJNAnVQ3SuF3DYd",
    brano: "二度寝",
    artista: "Creepy Nuts",
    titolo: "",
    testo: `Non ho la più pallida idea di cosa cazzo voglia dire ma ogni volta che la sentivo mi metteva di buon umore. Direi che per non far finire il mio funerale in un piagnisteo serve.`,
    immagini: [],
  },

  // 100
  {
    id: "0kdqcbwei4MDWFEX5f33yG",
    brano: "Bling-Bang-Bang-Born",
    artista: "Creepy Nuts",
    titolo: "",
    testo: `In questo momento tutti voi dovete alzarvi in piedi e ballare questa canzone.`,
    immagini: [],
  },

  // 101
  {
    id: "5dWT5EFyIgPEu04GwzTuqu",
    brano: "Ring The Bell",
    artista: "Orville Peck",
    titolo: "",
    testo: `C'è un punto specifico di questa canzone in cui Orville urla "Let it out" con una profondità di voce tale che ogni volta che la ascolto sento un tingle sul collo.`,
    immagini: [],
  },

  // 102
  {
    id: "21ogc36Tn5Hy6gpgWmueJC",
    brano: "MacArthur Park Suite",
    artista: "Donna Summer",
    titolo: "",
    testo: `Olimpiadi di Milano Cortina 2026, gara per le medaglie di pattinaggio artistico femminile. Alyssa Liu sale sulla pista e al posto delle solite ballate o musiche classiche deprimenti parte questa canzone. Avevo già sentito la versione originale di Richard Harris (che è presente in Beetlejuice 2) ma mai quella di Donna Summer. Alyssa procede a fare una performance che, anche per me che non capisco e non seguo il pattinaggio, è iconica: sembra che si stia divertendo sul ghiaccio, ha la faccia rilassata e sorride. Ho riguardato più e più volte quella performance anche se, ripeto, il pattinaggio artistico non mi è mai interessato, secondo me perché c'è sempre qualcosa di magnetico nel vedere una persona felice di fare quello in cui è brava.

Questo mi ha portato a scoprire davvero questa canzone e la carica di energia che i suoi 17:30 minuti regalano. Enjoy.`,
    immagini: [],
  },

  // 103
  {
    id: "5HGzKB3X49ijxxjmPPIODT",
    brano: "夢伴",
    artista: "Anita Mui",
    titolo: "",
    testo: `Pura magia anni 80. Davvero la migliore decade per la musica.`,
    immagini: [],
  },

  // 104
  {
    id: "6TT1rkkXEDaITj1xSOovbY",
    brano: "Zoltraak",
    artista: "Evan Call, Alina Lesnik",
    titolo: "",
    testo: `Frieren è il secondo anime (anche se lotta molto per il primo posto) più bello che abbia mai visto.`,
    immagini: [],
  },

  // 105
  {
    id: "3OlXDh31sBuXhMzR06WC92",
    brano: "Nazi (Live)",
    artista: "Chumbawamba",
    titolo: "",
    testo: `Scoperta per puro caso su TikTok. Chi avrebbe mai pensato che la band famosa per Thubthumbing fosse in realtà una band anarchica? E poi arriva una magnifica canzone chiamata Nazi in cui la band ti avvisa del pericolo del ritorno dei nazisti e sulla resistenza. Ovviamente i nazisti e i capitalisti in questa canzone corrispondono. AS THEY SHOULD. Quindi ricorda: "And we'll never rest again until every Nazi dies".`,
    immagini: [],
  },

  // 106
  {
    id: "3dEFa9KjOLEZl980ctEEv1",
    brano: "Ship To Wreck",
    artista: "Florence + The Machine",
    titolo: "",
    testo: `In un video di Mike's Mic una volta ha definito questa canzone come "The Songest Song" e sono abbastanza convinto che abbia ragione. Un capolavoro che parla di impegnarsi costruire una vita e poi avere la urge di distruggerla.`,
    immagini: [],
  },

  // 107
  {
    id: "6WRjufZUoxjaUNKOJ6QhWp",
    brano: "Queen Of Peace",
    artista: "Florence + The Machine",
    titolo: "",
    testo: `La miglior canzone che Florence abbia mai composto. Dall'inizio con gli archi flebili, poi si aggiungono anche le trombe in quello che sembra un lamento funebre e poi parte aggiungendo anche la batteria. Questa canzone è pura poesia "Like the stars chase the Sun over the glowing hill I will conquer" CI RENDIAMO CONTO? Purtroppo non ho mai avuto modo di sentirla dal vivo, il che forse è meglio perché credo che il mio corpo non avrebbe retto. Questa canzone è stata fatta per metterti nel modo di correre con un flowy dress in mezzo al vento sulle scogliere scozzesi, con le melodie discordanti di archi trombe e batteria di sottofondo.`,
    immagini: [],
  },

  // 108
  {
    id: "7H7SHw3YWXhb4zYqyoPNa1",
    brano: "Free",
    artista: "Florence + The Machine",
    titolo: "",
    testo: `"Sometimes I wonder if I should be medicated, if I would feel better just slightly sedated" Chi non l'ha mai pensato almeno una volta? Forse gli etereo bro alfa che dominano il mondo e che non hanno problemi. Io no, e quindi 

"Is this how it is?

Is this how it's always been?

To exist in the face of suffering and death

And somehow still keep singing".`,
    immagini: [],
  },

  // 109
  {
    id: "7xdHw4C522RbsxHL9KD9L6",
    brano: "Choreomania",
    artista: "Florence + The Machine",
    titolo: "",
    testo: `Prima dell'esistenza di questa canzone avevo solo sentito accennare a questo fenomeno. Poi il mio autismo non diagnosticato mi ha fatto cercare e cadere in un rabbit hole. Nel medioevo si diffondevano delle isterie di massa in cui la gente iniziava inspiegabilmente a ballare fino a cadere a terra morti per l'affaticamento. CUNT. La sensazione di impending doom descritta nella canzone, il fatto che tu stai facendo qualcosa che sai che ti porterà alla fine ma non riesci a smettere...`,
    immagini: [],
  },

  // 110
  {
    id: "0WFJEeyfg5iSaxCPMcVNRi",
    brano: "Tennessee Homesick Blues",
    artista: "Dolly Parton",
    titolo: "",
    testo: `Sono andato a vivere da solo a 19 anni cambiando città. Per carità, non mi sono spostato di così tanto, ma comunque ero in una città nuova e che tra l'altro odiavo. Torino mi mancava tanto perché è sempre stata e sarà sempre casa mia. Questo sentimento è espresso benissimo in questa canzone di Dolly, e il bello è che non lo esprime in una canzone strappalacrime e struggente, ma riesce a farti riflettere sulla bellezza della sua casa e sulla nostalgia con una canzone upbeat e che comunque ti mette di buon umore.`,
    immagini: [],
  },

  // 111
  {
    id: "0jR46VaL8jJ6BX5dbjXwDE",
    brano: "Sweet Transvestite",
    artista: "Tim Curry, The Rocky Horror Picture Show",
    titolo: "",
    testo: `Rocky horror mi ha cambiato la vita. Credo che tutti i queer che lo hanno visto abbiano provato la stessa sensazione. Per questo quando nel giro di 2 giorni abbiamo perso sia Dolly sia Tim ho passato la bellezza di 3 giorni a piangere senza interruzione. Ho fatto un'intera tesina sull'alterità nel Rocky Horror, e Sweet Travestite è il momento in cui quei due etero basici di Brad e Janet si scontrano con l'altro, con il queer per eccellenza Dr Frank'N'Furter. La loro reazione è quella di urlare e svenire e lo trovo esilarante, il fatto che al mondo esistano delle persone così represse e così poco a contatto con sé stessi che nel momento in cui vedono una persona che è unapologetically themselves semplicemente vanno in corto circuito.`,
    immagini: [],
  },

  // 112
  {
    id: "6nYVc04VbUFFZfYot9NS8Q",
    brano: "Wild and Untamed Thing",
    artista: "Tim Curry, Richard O'Brien, The Rocky Horror Picture Show",
    titolo: "",
    testo: `"Don't Dream it, Be it" questo è il culmine della trasformazione di Brad e Janet, quando finalmente si rendono conto dentro di loro che l'unica differenza tra loro e "l'altro" è che loro stavano reprimendo quello che erano veramente per riuscire a vivere all'interno di una società con delle norme stringenti. "Io ho scritto delle poesie" diceva un vecchio saggio, e la mia poesia sarebbe che "Se nel mondo ci si volesse un po' più di bene, e ognun ammettesse che gli piace il pisello, nel mondo ci sarebbero meno pene, e ne sarebbe assai più bello".`,
    immagini: [],
  },

];
