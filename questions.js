/* Packarps Julquiz – Året 2026. Frågor med fyra svarsalternativ.
   Alla fakta är kontrollerade mot Wikipedia (sv/en), Valmyndigheten, SOK, NobelPrize.org och årskrönikor, december 2026.
   answer = index (0–3) för rätt alternativ i options. */

const LETTERS = ["A", "B", "C", "D"];
const OPTION_COLORS = ["var(--opt-a)", "var(--opt-b)", "var(--opt-c)", "var(--opt-d)"];
const OPTION_SHAPES = ["▲", "◆", "●", "■"];

const CATEGORY_ICONS = {
  "Sport": "🏅",
  "Sverige": "🇸🇪",
  "Kultur & Musik": "🎤",
  "Världen": "🌍",
  "Vetenskap & Teknik": "🔬",
  "Samhälle": "🏛️",
};

const QUESTIONS = [
  /* ---------- DEL 1: UPPVÄRMNING ---------- */
  {
    id: 1, part: 1, category: "Sport",
    question: "Var arrangerades de olympiska vinterspelen 2026?",
    options: ["Peking", "Milano och Cortina", "Sotji", "Oslo och Lillehammer"],
    answer: 1,
    fact: "Vinter-OS 2026 hölls 6–22 februari i Milano och Cortina d'Ampezzo i Italien. Det var första gången två orter officiellt delade på ett vinter-OS.",
  },
  {
    id: 2, part: 1, category: "Kultur & Musik",
    question: "Vem vann Melodifestivalen 2026 och fick representera Sverige i Eurovision?",
    options: ["Felicia", "Loreen", "KAJ", "Måns Zelmerlöw"],
    answer: 0,
    fact: "Felicia (Felicia Eriksson) vann finalen i Strawberry Arena den 7 mars 2026 med låten ”My System”.",
  },
  {
    id: 3, part: 1, category: "Sport",
    question: "Vilket land blev världsmästare när fotbolls-VM 2026 avgjordes i USA, Kanada och Mexiko?",
    options: ["Argentina", "Frankrike", "Spanien", "England"],
    answer: 2,
    fact: "Spanien slog Argentina med 1–0 efter förlängning i finalen på Metlife Stadium den 19 juli 2026. Det var Spaniens andra VM-guld.",
  },
  {
    id: 4, part: 1, category: "Kultur & Musik",
    question: "Vilket land vann Eurovision Song Contest 2026 i Wien?",
    options: ["Sverige", "Finland", "Österrike", "Bulgarien"],
    answer: 3,
    fact: "Bulgariens Dara vann den 16 maj 2026 med låten ”Bangaranga”. Det var Bulgariens första seger i Eurovision någonsin.",
  },
  {
    id: 5, part: 1, category: "Sverige",
    question: "Vilket parti blev störst i riksdagsvalet den 13 september 2026?",
    options: ["Moderaterna", "Socialdemokraterna", "Sverigedemokraterna", "Centerpartiet"],
    answer: 1,
    fact: "Socialdemokraterna fick 28,02 procent av rösterna och 99 mandat. Moderaterna blev näst störst med 19,85 procent.",
  },
  {
    id: 6, part: 1, category: "Sport",
    question: "Hur många medaljer tog Sverige totalt i vinter-OS 2026 – landets bästa vinter-OS någonsin?",
    options: ["18", "12", "15", "24"],
    answer: 0,
    fact: "Sverige tog 18 medaljer: åtta guld, sex silver och fyra brons. Hela tio av medaljerna kom i längdskidåkningen.",
  },
  {
    id: 7, part: 1, category: "Världen",
    question: "Vilket land införde euron som valuta den 1 januari 2026?",
    options: ["Rumänien", "Polen", "Kroatien", "Bulgarien"],
    answer: 3,
    fact: "Bulgarien blev euroområdets 21:a medlem vid årsskiftet 2026. Kroatien hade redan infört euron 2023.",
  },
  {
    id: 8, part: 1, category: "Vetenskap & Teknik",
    question: "Vilken bemannad NASA-färd flög runt månen i april 2026 – den första sedan 1972?",
    options: ["Apollo 18", "Gemini 12", "Artemis II", "Voyager 3"],
    answer: 2,
    fact: "Artemis II sköts upp den 1 april 2026 med fyra astronauter. Den 6 april slog besättningen rekordet för hur långt människor någonsin varit från jorden.",
  },
  {
    id: 9, part: 1, category: "Samhälle",
    question: "Vilket förbud började gälla i alla Sveriges grundskolor vid skolstarten hösten 2026?",
    options: ["Godisförbud", "Läxförbud", "Mobilförbud", "Rastförbud"],
    answer: 2,
    fact: "Det nationella mobilförbudet i grundskolan, fritidshem och öppen fritidsverksamhet trädde i kraft den 1 augusti 2026.",
  },
  {
    id: 10, part: 1, category: "Sport",
    question: "Vilken svensk vann New York Marathon 2026 i sitt allra första tävlingsmaraton?",
    options: ["Andreas Almgren", "Armand Duplantis", "Mustafa Mohamed", "Emil Svensk"],
    answer: 0,
    fact: "Andreas Almgren vann den 1 november 2026 på 2.06.01 och blev första svensk att vinna New York Marathon. I december fick han Bragdguldet.",
  },

  /* ---------- DEL 2: SVÅRARE RUNDA (1,5× POÄNG) ---------- */
  {
    id: 11, part: 2, category: "Sport",
    question: "Vem gjorde finalens enda mål när Spanien vann fotbolls-VM 2026?",
    options: ["Lamine Yamal", "Lionel Messi", "Kylian Mbappé", "Ferran Torres"],
    answer: 3,
    fact: "Inhopparen Ferran Torres avgjorde i den 106:e minuten och utsågs till finalens bäste spelare.",
  },
  {
    id: 12, part: 2, category: "Kultur & Musik",
    question: "Vem fick Nobelpriset i litteratur 2026?",
    options: ["Jon Fosse", "Anne Carson", "Han Kang", "Haruki Murakami"],
    answer: 1,
    fact: "Den kanadensiska poeten och författaren Anne Carson fick priset för sitt djärva och uppfinningsrika författarskap i lekfull dialog med den klassiska traditionen.",
  },
  {
    id: 13, part: 2, category: "Sverige",
    question: "Vilka partier ingick i regeringen som Ulf Kristersson bildade efter valet 2026?",
    options: ["M, KD, L och C", "M, KD, L och SD", "S, V, MP och C", "S, C, MP, KD och L"],
    answer: 0,
    fact: "Efter 78 dagar av regeringsbildning valdes Kristersson den 30 november 2026 till statsminister för en borgerlig fyrpartiregering med Moderaterna, Kristdemokraterna, Liberalerna och Centerpartiet.",
  },
  {
    id: 14, part: 2, category: "Sport",
    question: "Vilken svensk vann Indianapolis 500 år 2026 med bara 23 tusendelars marginal?",
    options: ["Marcus Ericsson", "Kenny Bräck", "Felix Rosenqvist", "Linus Lundqvist"],
    answer: 2,
    fact: "Felix Rosenqvist vann den 24 maj 2026 med den minsta segermarginalen i loppets historia. Han blev den tredje svensken att vinna Indy 500, efter Kenny Bräck och Marcus Ericsson.",
  },
  {
    id: 15, part: 2, category: "Vetenskap & Teknik",
    question: "Vem fick Nobelpriset i fysik 2026 för arbetet med IceCube och upptäckten av högenergetiska neutriner från rymden?",
    options: ["Alain Aspect", "John Hopfield", "Michel Devoret", "Francis Halzen"],
    answer: 3,
    fact: "Francis Halzen belönades för avgörande insatser för neutrinobservatoriet IceCube vid Sydpolen och upptäckten av högenergetiska neutriner med ursprung utanför vårt solsystem.",
  },
  {
    id: 16, part: 2, category: "Sport",
    question: "Vilken höjd klarade Armand Duplantis när han satte världsrekord i stavhopp i Uppsala i mars 2026?",
    options: ["6,29 m", "6,31 m", "6,27 m", "6,35 m"],
    answer: 1,
    fact: "Den 12 mars 2026 klarade Duplantis 6,31 meter redan i första försöket på sin egen gala Mondo Classic. Det var hans 15:e världsrekord.",
  },
  {
    id: 17, part: 2, category: "Världen",
    question: "Vem blev kung av Norge när Harald V avled i augusti 2026?",
    options: ["Olav VI", "Harald VI", "Haakon VIII", "Magnus VIII"],
    answer: 2,
    fact: "Kung Harald V dog den 28 augusti 2026 efter 35 år på tronen. Sonen efterträdde honom och svor eden i Stortinget den 1 september som kung Haakon VIII.",
  },
  {
    id: 18, part: 2, category: "Sport",
    question: "Vilket lag tog sitt första SM-guld i herrfotboll 2026?",
    options: ["Sirius", "Hammarby", "Djurgården", "Elfsborg"],
    answer: 0,
    fact: "IK Sirius blev svenska mästare den 29 november 2026. Zalán Vancsas mål gav klubben från Uppsala dess första SM-guld.",
  },
  {
    id: 19, part: 2, category: "Samhälle",
    question: "Vilken svensk produkt fick i november 2026 som första svenska produkt en skyddad geografisk beteckning i EU?",
    options: ["Surströmming", "Polkagris", "Knäckebröd", "Dalahästen"],
    answer: 3,
    fact: "Den 3 november 2026 fick dalahästen skyddad geografisk beteckning (SGB) i EU, som första svenska produkt.",
  },
  {
    id: 20, part: 2, category: "Kultur & Musik",
    question: "Vilken placering fick Felicia och Sverige i finalen av Eurovision Song Contest 2026?",
    options: ["5:e plats", "20:e plats", "2:a plats", "12:e plats"],
    answer: 1,
    fact: "Sverige slutade på 20:e plats med 51 poäng, landets sämsta finalplacering sedan 2010. I semifinalen hade Felicia däremot kommit tvåa.",
  },
];
