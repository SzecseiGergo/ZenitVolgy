const plants = [
  {
    _id: '6257326ca4457e2db2e75610',
    imgUrl: 'https://res.cloudinary.com/szecseigergo/image/upload/v1655025793/Alternanthera_reineckii_goggbw.jpg',
    hungarianName: 'Papagájvirág',
    latinName: 'Alternanthera reineckii',
    maxHeight: 40,
    origin: 'Dél-Amerika trópusi vidéke.',
    naturalHabitat: 'Mocsarak.',
    lighting: 'Intenzív.',
    temperature: '24 - 26',
    ph: '6,5 - 7,5',
    waterHardness: '3,4 - 5,6',
    description: ' Az Alternanthera reineckii lándzsa alakú levelei szórt állásúak, azaz hol egyik, hol másik oldalról fogják körbe a vízinövény szárát. Minél erősebb fényt kapnak, annál jobban érvényesül leveleiken a vörös vagy a lila szín. Az Alternanthera reineckii nagyon mutatós és a színei jól érvényesülnek, ha dús növényzet közé ültetjük. Hamar megszokja az akváriumi környezetet. Rendszeres növényi tápsózás mellett egészséges, szép növénnyé fejlődik. Dugványozással szaporítható (az oldalhajtásokat kell levágni és továbbültetni). Ha csoportosan ültetjük, hagyjunk 10 cm-t az egyes palánták között, hogy a növény alsó levelei is elég fényt kapjanak.',
    placement: 'háttérnövény',
    price: 1990,
  },
  {
    _id: '6257326ca4457e2db2e75611',
    imgUrl: 'https://res.cloudinary.com/szecseigergo/image/upload/v1655025793/Anubias_barteri_var_glabra_bttxen.jpg',
    hungarianName: 'Nyugat-afrikai vízilándzsa',
    latinName: 'Anubias barteri var. glabra',
    maxHeight: 40,
    origin: 'Nyugat-Afrika; Guinea, Libéria, Elefántcsontpart, Kamerun, Gabon, Kongói Demokratikus Köztársaság',
    naturalHabitat: 'A folyók és patakok part menti részein, ahol sűrű növényzetet alkot.',
    lighting: 'Gyenge-közepes.',
    temperature: '22 - 28',
    ph: '5,0 - 8,0',
    waterHardness: '2,0 - 12,0',
    description: 'Mocsári növény, vastag, kb. 8 mm átmérőjű rizómával. A növény sötétzöld színű, lándzsahegyre emlékeztető\n'
      + ' levelei hosszú száron nőnek, a levél hosszúsága általában ötszöröse a levél szélességének. A levél 1,5-9 cm széles,\n'
      + ' és 6-21 cm hosszú. A levél szára 30-35 cm hosszú. Hasonlóan más Anubias fajokhoz, ez a növény is képes részben, vagy\n'
      + ' teljesen víz alatt növekedni, viszont a növény rizómájának a talaj fölött kell lennie, például kövekre, vagy gyökerekhez erősítve.\n'
      + ' A többi Anubiashoz hasonlóan szívós és viszonylag igénytelen növény. A legtöbb növényevő hal nem csipkedi, mert nagy és kemény levelei vannak,\n'
      + ' ezért akár afrikai sügéres, vagy aranyhalas akváriumba is kiváló választás lehet. Gyengébb világítás mellett is jól tartható, bár lassú\n'
      + ' növekedése miatt algásodásra hajlamos. Kedveli a vízáramlást, általában ilyen helyeken jobban is nő. Víz alatt általában alacsonyabbra\n'
      + ' nő csak, viszont egy paludáriumban akár 60 cm magasságot is elérhet. Jellemzően 4-8 levelet hoz évente.\n'
      + 'Szaporítani rizóma osztással lehet, de ügyeljünk rá, hogy az új rizómán 3-4 levél is legyen.',
    placement: 'Középtéri / háttérnövény',
    price: 1990,
  },
  {
    _id: '6257326ca4457e2db2e75612',
    imgUrl: 'https://res.cloudinary.com/szecseigergo/image/upload/v1655025793/anubias_barteri_nana_vnz4b2.jpg',
    hungarianName: ' Törpe vízilándzsa',
    latinName: ' Anubias barteri var. nana',
    maxHeight: 15,
    origin: 'Afrika; Kamerun',
    naturalHabitat: 'Mocsarak, vagy teljesen a víz alá merül, vagy kétéltű.',
    lighting: 'Gyenge.',
    temperature: '24 - 26',
    ph: '6 - 8',
    waterHardness: '3,4 - 5,6',
    description: ' Ezt a kis „törpe növényt" a legjobb előre ültetni az akváriumban. Mélyzöld levelei a töve körül ,,kokárda" alakban szétterülnek, s a legtöbb hallal, így a bölcsőszájúakkal szemben is, ellenállók. A növény rizómája (gyökértörzse) és a gyökerei viszont gyengék, sérülékenyek. Ültetéskor vigyázva fogjuk meg a rizómát, s óvatosan szorítsuk be egy kő vagy a dekoráció egy faága alá. Könynyű szaporítani és nem kíván különösebb gondozást. Közepes fénnyel megelégszik, csak arra kell ügyelni, nehogy elszaporodjanak rajta a fonalas algák, azok ugyanis szívesen megtelepednek a levelein. Ha szaporítani akarjuk, úgy kell feldarabolni a rizómát, hogy mindegyik darabra 3-4 levél is jusson: csak a leveles töredékeket érdemes elültetni.',
    placement: 'előtéri',
    price: 1490,
  },
  {
    _id: '6257326ca4457e2db2e75613',
    imgUrl: 'https://res.cloudinary.com/szecseigergo/image/upload/v1655025793/Anubias_hastifolia_vajjhx.jpg',
    hungarianName: ' Hosszúszárú vízilándzsa',
    latinName: 'Anubias hastifolia',
    maxHeight: 45,
    origin: 'Nyugat-Afrika; Ghána, Nigéria, Kamerun, Zaire',
    naturalHabitat: 'Erdei folyók és patakok árnyékos partjain és mocsarakban.',
    lighting: 'Közepes',
    temperature: '22 - 28',
    ph: '5,5 - 9',
    waterHardness: '4 - 18',
    description: ' A Hosszúszárú vízilándzsának, mint neve is mutatja, sokkal hosszabb szára van a többi Anubias-hoz képest, levelei pedig nyílhegy alakúak. A többi Anubiashoz hasonlóan szívós és viszonylag igénytelen növény. A legtöbb növényevő hal nem csipkedi, mert nagy és kemény levelei vannak, ezért akár afrikai sügéres, vagy aranyhalas akváriumba is kiváló választás lehet. Gyengébb világítás mellett is jól tartható, bár lassú növekedése miatt algásodásra hajlamos. Fontos, hogy a növény rizómáját, amely elérheti az 1,5 cm vastagságot, nem szabad a talajba elásni, viszont sűrű gyökérzetet ereszt, ami képes kövekre, vagy gyökerekre rögzíteni a növényt, így kedvelt dekorációja az akváriumoknak. Képes a vízfelszín alatt és felett is megélni, ezért paludáriumokban is kedvelt növény, de a víz alatt sokkal lassabban fejlődik és nehezebben szokik hosszá a teljesen víz alatti léthez. A sérült leveleket célszerű levágni, ezzel is elősegíthetjük, hogy a növény új leveleket növesszen. A megfelelő növekedéshez vastartalmú tápozás javasolt. Szaporítani rizóma osztással lehet, de ügyeljünk rá, hogy az új rizómán 3-4 levél is legyen.',
    placement: 'középtéri',
    price: 1990,
  },
];
export default plants;
