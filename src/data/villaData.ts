export interface VillaSpace {
  id: string;
  number: string;
  category: 'prizemlje' | 'kat' | 'eksterijer';
  categoryLabel: string;
  title: string;
  area: string;
  capacity: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export type GalleryCategory = 'unutrasnjost' | 'terasa' | 'okolis';

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  categoryLabel: string;
  zone: string;
  image: string;
  alt: string;
}

export interface AmenityGroup {
  title: string;
  items: string[];
}

export interface DistanceItem {
  place: string;
  note: string;
  distance: string;
}

export interface VideoTour {
  id: string;
  youtubeId: string;
  title: string;
  subtitle: string;
  url: string;
}

export const SLEME_CONTACT = {
  brandName: 'Kuća za odmor „Sleme“',
  rating: 'Kategorizacija 3 zvjezdice (***)',
  address: 'Sleme Skradsko kbr. 9, Općina Skrad',
  region: 'Gorski kotar · Općina Skrad',
  mapsUrl: 'https://maps.app.goo.gl/Ntyia9KkTkMUERsE8',
  hostName: 'Davorin',
  phoneDisplay: '091 / 537 0578',
  phoneHref: 'tel:+385915370578',
  whatsappHref: 'https://wa.me/385915370578',
  email: 'davorin.jugovic@gmail.com',
  channels: 'Poziv, SMS, WhatsApp, Viber i Messenger',
} as const;

export const SLEME_IMAGES = {
  heroHouse: '/assets/aistudio/503985230_1021559390147220_5662810603359903242_n_04e73140.jpg',
  balconyView: '/assets/aistudio/485055933_954263743543452_3183101219469049936_n_a6739afc.jpg',
  houseWinterHotTub: '/assets/aistudio/896924020_1435474662089022_2971879799628455241_n_35a9a6f1.jpg',
  houseWinterSnow: '/assets/aistudio/903210616_1437327601903728_4674389970799727979_n_27c94162.jpg',
  hotTub: '/assets/aistudio/897281828_1435474598755695_1011789565968219630_n_e6846451.jpg',
  grillPavilion: '/assets/aistudio/484849393_954263313543495_8801649900111757768_n_df01d81d.jpg',
  grillExterior: '/assets/aistudio/485008167_954263736876786_5845335405734873981_n_1106fe99.jpg',
  grillWinter: '/assets/aistudio/900103440_1435474695422352_8212152781132952937_n_a4177005.jpg',
  playgroundYard: '/assets/aistudio/484975673_954263746876785_671767065954500829_n_769e5036.jpg',
  blagovaonica: '/assets/aistudio/485000907_954263776876782_8307501526238751756_n_7f7816dd.jpg',
  pecNaDrva: '/assets/aistudio/206298324_122399223381936_2959146564959317170_n_1a03f0c5.jpg',
  kuhinjaSudoper: '/assets/aistudio/206810120_122399320048593_4375354336456471259_n_40369d55.jpg',
  kuhinjaPloca: '/assets/aistudio/208444508_122399353381923_3385410579790513475_n_76a7dbe3.jpg',
  soba1: '/assets/aistudio/484810862_954263733543453_803408946618757767_n_c3c14704.jpg',
  soba2: '/assets/aistudio/485379276_954263750210118_130048375785880124_n_d7890da2.jpg',
  kupaonicaPrizemlje: '/assets/aistudio/902870980_1434246755530503_3068355185173787439_n_9cd5ef6f.jpg',
  livingRoom: '/assets/aistudio/484852633_954263593543467_4691085445711511748_n_4b23bac8.jpg',
  livingRoomEvening: '/assets/aistudio/901375267_1438841435085678_6683978556017457275_n_34c1ee6b.jpg',
  kutakFotelje: '/assets/aistudio/485382658_954263623543464_5164180166357968254_n_2e8d265a.jpg',
  soba3: '/assets/aistudio/484846001_954263590210134_2045022484524291824_n_be8845b0.jpg',
  soba4: '/assets/aistudio/484852307_954263350210158_7806698072754131360_n_487c0a33.jpg',
  zeleniVir: '/assets/aistudio/Zeleni-Vir-09_e7b1d2a3.jpg',
  vrazjiProlaz: '/assets/aistudio/zeleni_vir_vrazji_prolaz_skrad5-768x1024_d40d8e3c.jpg',
} as const;

export const SLEME_SPECS = [
  { label: 'Kapacitet', value: 'Do 10 osoba' },
  { label: 'Površina kuće', value: '160 m² (prizemlje i kat)' },
  { label: 'Spavaće sobe', value: '4 sobe · 2 kupaonice + WC' },
  { label: 'Objekt za druženje', value: '20 m² · vanjska kupka' },
] as const;

export const SLEME_SPACES: VillaSpace[] = [
  {
    id: 'prizemlje-sobe',
    number: '01.',
    category: 'prizemlje',
    categoryLabel: 'Prizemlje',
    title: 'Prizemlje: blagovaonica s peći na drva, kuhinja i dvije sobe',
    area: 'Prizemlje',
    capacity: 'Do 6 osoba u 2 sobe',
    description:
      'U prizemlju su smještene kuhinja i blagovaonica sa stolom za 8 osoba, trosjedom, LED televizorom i peći na drva sa staklenim vratima, hodnik, kupaonica s tušem i WC-om te izlaz na terasu i balkon.',
    highlights: [
      '1. spavaća soba: bračni krevet 140 × 200 cm',
      '2. spavaća soba: bračni krevet 180 × 200 cm + 2 kreveta 90 × 200 cm + Smart LED TV',
      'Blagovaonica sa stolom za 8 osoba, trosjedom, LED TV-om i peći na drva sa staklenim vratima',
      'Kupaonica s tušem i WC-om, balkon i terasa',
    ],
    image: SLEME_IMAGES.blagovaonica,
    imageAlt: 'Blagovaonica u prizemlju Kuće za odmor Sleme sa stolom, trosjedom, TV-om i izlazom na balkon',
  },
  {
    id: 'kat-dnevni-sobe',
    number: '02.',
    category: 'kat',
    categoryLabel: '1. kat',
    title: '1. kat: dnevni boravak s OLED TV-om i dvije sobe',
    area: 'Prvi kat',
    capacity: 'Do 4 osobe + putni krevetić',
    description:
      'Gornja etaža nudi prostrani dnevni boravak s kutnom garniturom na razvlačenje, klima uređajem, prostorom s foteljama za odmor te Smart OLED TV-om od 55" sa soundbarom i Netflixom.',
    highlights: [
      '3. spavaća soba: bračni krevet 160 × 200 cm',
      '4. spavaća soba: bračni krevet 180 × 200 cm + putni krevetić za dijete',
      'Dnevni boravak: kutna garnitura na razvlačenje, fotelje za odmor, klima, 55" Smart OLED TV + soundbar + Netflix',
      'Kupaonica s kadom i zasebni WC',
    ],
    image: SLEME_IMAGES.livingRoomEvening,
    imageAlt: 'Večernji ugođaj dnevnog boravka na 1. katu sa Smart OLED TV-om, kutnom garniturom i drvenim kosinama',
  },
  {
    id: 'drvena-kupka',
    number: '03.',
    category: 'eksterijer',
    categoryLabel: 'Eksterijer',
    title: 'Vanjska drvena kupka (Hot tub) tijekom cijele godine',
    area: 'Otvoreno dvorište',
    capacity: 'Dostupna sva 4 godišnja doba',
    description:
      'U ponudi tijekom cijele godine nalazi se vanjska drvena kupka s hidromasažom, podvodnom LED rasvjetom i ugrađenim Bluetooth ozvučenjem za opuštanje pod otvorenim nebom.',
    highlights: [
      'Hidromasažni sustav s toplom vodom ljeti i zimi',
      'Ugrađena ambijentalna LED rasvjeta za večernje kupanje',
      'Bluetooth ozvučenje za reprodukciju vlastite glazbe',
      'Okružena mirom šume u Slemenskom kraju',
    ],
    image: SLEME_IMAGES.hotTub,
    imageAlt: 'Vanjska drvena kupka s toplom vodom, LED rasvjetom i pogledom na šumu Gorskog kotara',
  },
  {
    id: 'objekt-za-druzenje',
    number: '04.',
    category: 'eksterijer',
    categoryLabel: 'Eksterijer',
    title: 'Objekt za druženje s kaminom, pekom i roštiljem',
    area: '20 m²',
    capacity: 'Zasebna sjenica uz kuću',
    description:
      'Neposredno uz kuću smješten je natkriveni objekt za druženje površine 20 m² opremljen svim priborom za pripremu tradicionalnih jela na otvorenoj vatri.',
    highlights: [
      'Zidani kamin i oprema za roštilj s pripremljenim drvima',
      'Peka, ražanj, kotlić za gulaš i pekač za krumpir',
      'Kompletan pribor za jelo i piće spreman za goste',
      'Besplatni privatni parking za više automobila',
    ],
    image: SLEME_IMAGES.grillPavilion,
    imageAlt: 'Natkriveni objekt za druženje od 20 m² s kaminom, pekom i drvenim stolom',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'sleme-g0',
    title: 'Kuća za odmor „Sleme“ izvana',
    caption: 'Kamena i ciglena kuća okružena zelenim travnjakom, s natkrivenom terasom, visećom ležaljkom i vanjskom drvenom kupkom.',
    category: 'okolis',
    categoryLabel: 'Okoliš',
    zone: 'Eksterijer · Proljeće i ljeto',
    image: SLEME_IMAGES.heroHouse,
    alt: 'Kuća za odmor Sleme izvana sa zelenim travnjakom, natkrivenom terasom i drvenom kupkom',
  },
  {
    id: 'sleme-g1',
    title: 'Objekt za druženje s kaminom i pekom (20 m²)',
    caption: 'Zidani kamin, oprema za roštilj s drvima, peka, ražanj, kotlić za gulaš, pekač za krumpir i masivni stol s klupama.',
    category: 'terasa',
    categoryLabel: 'Terasa i kupka',
    zone: 'Unutrašnjost objekta za druženje',
    image: SLEME_IMAGES.grillPavilion,
    alt: 'Unutrašnjost objekta za druženje od 20 m² sa zidanim kaminom, pekom, drvima i drvenim stolom',
  },
  {
    id: 'sleme-g2',
    title: 'Vanjska hidromasažna kupka (Hot tub)',
    caption: 'Dostupna tijekom cijele godine uz hidromasažu, ambijentalnu LED rasvjetu i Bluetooth ozvučenje.',
    category: 'terasa',
    categoryLabel: 'Terasa i kupka',
    zone: 'Večernje opuštanje',
    image: SLEME_IMAGES.hotTub,
    alt: 'Vanjska hidromasažna kupka (Hot tub) s plavom LED rasvjetom pod natkrivenom terasom navečer',
  },
  {
    id: 'sleme-g20',
    title: 'Drvena kupka i terasa u zimskom sumraku',
    caption: 'Topla drvena kupka spremna i u najhladnijim zimskim večerima uz toplu rasvjetu na kamenom zidu.',
    category: 'terasa',
    categoryLabel: 'Terasa i kupka',
    zone: 'Zima · Drvena kupka',
    image: SLEME_IMAGES.houseWinterHotTub,
    alt: 'Vanjska drvena kupka s dimnjakom i natkrivena terasa kuće u snježnom sumraku',
  },
  {
    id: 'sleme-g3',
    title: 'Balkon i pogled na objekt za druženje',
    caption: 'Natkriveni balkon sa stolom za jutarnju kavu i pogledom na zeleni voćnjak i drveni objekt za druženje.',
    category: 'terasa',
    categoryLabel: 'Terasa i kupka',
    zone: 'Balkon i dvorište',
    image: SLEME_IMAGES.balconyView,
    alt: 'Pogled s balkona Kuće za odmor Sleme na uređeno dvorište i drveni objekt za druženje',
  },
  {
    id: 'sleme-g4',
    title: 'Okoliš kuće i dječje igralište',
    caption: 'Veliko ograđeno dvorište s trampolinom, ljuljačkama i toboganom za djecu te prostorom za nogomet i boće.',
    category: 'okolis',
    categoryLabel: 'Okoliš',
    zone: 'Dvorište i igralište',
    image: SLEME_IMAGES.playgroundYard,
    alt: 'Zeleno dvorište kuće s trampolinom, ljuljačkama, toboganom i cvijećem',
  },
  {
    id: 'sleme-g5',
    title: 'Objekt za druženje u zelenilu voćnjaka',
    caption: 'Zasebna drvena sjenica površine 20 m² na prostranom travnjaku u mirnom okruženju Slemenskog kraja.',
    category: 'okolis',
    categoryLabel: 'Okoliš',
    zone: 'Proljeće i ljeto',
    image: SLEME_IMAGES.grillExterior,
    alt: 'Vanjski izgled drvenog objekta za druženje na zelenoj livadi okruženoj stablima',
  },
  {
    id: 'sleme-g21',
    title: 'Kuća za odmor „Sleme“ pod snijegom',
    caption: 'Prava goranska zima u Slemenskom kraju — u toplini kuće uz peć na drva i centralno grijanje.',
    category: 'okolis',
    categoryLabel: 'Okoliš',
    zone: 'Eksterijer · Zima',
    image: SLEME_IMAGES.houseWinterSnow,
    alt: 'Pročelje Kuće za odmor Sleme i očišćena snježna staza u dubokom snijegu',
  },
  {
    id: 'sleme-g6',
    title: 'Objekt za druženje u zimskoj idili',
    caption: 'Sjenica s kaminom pod snježnim pokrivačem — idealno nakon sanjkanja u Kupjaku ili Ravnoj Gori.',
    category: 'okolis',
    categoryLabel: 'Okoliš',
    zone: 'Zima u Gorskom kotaru',
    image: SLEME_IMAGES.grillWinter,
    alt: 'Objekt za druženje i drvena ograda pod svježim snijegom za sunčanog zimskog dana',
  },
  {
    id: 'sleme-g7',
    title: 'Blagovaonica i izlaz na balkon (Prizemlje)',
    caption: 'Stol za 8 osoba, trosjed, LED TV i velika staklena vrata prema natkrivenom balkonu i dvorištu.',
    category: 'unutrasnjost',
    categoryLabel: 'Unutrašnjost',
    zone: 'Prizemlje · Blagovaonica',
    image: SLEME_IMAGES.blagovaonica,
    alt: 'Blagovaonica u prizemlju sa stolom za objedovanje, trosjedom, televizorom i izlazom na balkon',
  },
  {
    id: 'sleme-g8',
    title: 'Peć na drva, pećnica i klima uređaj (Prizemlje)',
    caption: 'Peć na drva sa staklenim vratima uz prolaz prema kuhinji, ugradbena pećnica i inverter klima uređaj.',
    category: 'unutrasnjost',
    categoryLabel: 'Unutrašnjost',
    zone: 'Prizemlje · Grijanje i kuhinja',
    image: SLEME_IMAGES.pecNaDrva,
    alt: 'Peć na drva sa staklenim vratima, ugradbena pećnica i klima uređaj u prizemlju',
  },
  {
    id: 'sleme-g9',
    title: 'Kuhinja s indukcijskom pločom (Prizemlje)',
    caption: 'Indukcijska ploča za kuhanje, kuhalo za vodu s čajem i kavom te opremljeni kuhinjski ormarići.',
    category: 'unutrasnjost',
    categoryLabel: 'Unutrašnjost',
    zone: 'Prizemlje · Kuhinja',
    image: SLEME_IMAGES.kuhinjaPloca,
    alt: 'Kuhinja u prizemlju s indukcijskom pločom, kuhalom za vodu i spremnicima za kavu i šećer',
  },
  {
    id: 'sleme-g10',
    title: 'Sudoper i posuđe (Prizemlje)',
    caption: 'Kompletno posuđe, čaše i pribor u gornjim elementima uz sudoper i perilicu posuđa.',
    category: 'unutrasnjost',
    categoryLabel: 'Unutrašnjost',
    zone: 'Prizemlje · Kuhinja',
    image: SLEME_IMAGES.kuhinjaSudoper,
    alt: 'Sudoper i gornji kuhinjski elementi s čašama u prizemlju',
  },
  {
    id: 'sleme-g11',
    title: '1. spavaća soba u prizemlju',
    caption: 'Bračni krevet 140 × 200 cm s noćnim lampicama, radijatorom centralnog grijanja i pripremljenim ručnicima.',
    category: 'unutrasnjost',
    categoryLabel: 'Unutrašnjost',
    zone: 'Prizemlje · 1. soba',
    image: SLEME_IMAGES.soba1,
    alt: 'Prva spavaća soba u prizemlju s bračnim krevetom i toplom rasvjetom',
  },
  {
    id: 'sleme-g12',
    title: '2. spavaća soba u prizemlju',
    caption: 'Bračni krevet 180 × 200 cm, dva kreveta za jednu osobu 90 × 200 cm, Smart LED TV i stolica za ljuljanje.',
    category: 'unutrasnjost',
    categoryLabel: 'Unutrašnjost',
    zone: 'Prizemlje · 2. soba',
    image: SLEME_IMAGES.soba2,
    alt: 'Druga spavaća soba u prizemlju s bračnim krevetom i dva odvojena kreveta za jednu osobu',
  },
  {
    id: 'sleme-g13',
    title: 'Kupaonica u prizemlju',
    caption: 'Kupaonica s tušem, WC-om, umivaonikom, radijatorom i perilicom rublja uz tekući prašak.',
    category: 'unutrasnjost',
    categoryLabel: 'Unutrašnjost',
    zone: 'Prizemlje · Kupaonica',
    image: SLEME_IMAGES.kupaonicaPrizemlje,
    alt: 'Kupaonica u prizemlju s perilicom rublja, umivaonikom i WC-om',
  },
  {
    id: 'sleme-g14',
    title: 'Dnevni boravak na 1. katu',
    caption: 'Drveno potkrovlje s velikom kutnom garniturom na razvlačenje, klima uređajem i Smart OLED TV-om 55" + soundbar + Netflix.',
    category: 'unutrasnjost',
    categoryLabel: 'Unutrašnjost',
    zone: '1. kat · Dnevna zona',
    image: SLEME_IMAGES.livingRoom,
    alt: 'Dnevni boravak u drvenom potkrovlju na 1. katu s velikom kutnom garniturom i klima uređajem',
  },
  {
    id: 'sleme-g19',
    title: 'Večernji ugođaj i Smart OLED TV 55" (1. kat)',
    caption: 'Opuštanje uz filmove i Netflix na velikom OLED ekranu u toplom drvenom potkrovlju s ambijentalnom rasvjetom.',
    category: 'unutrasnjost',
    categoryLabel: 'Unutrašnjost',
    zone: '1. kat · Večernji boravak',
    image: SLEME_IMAGES.livingRoomEvening,
    alt: 'Dnevni boravak na 1. katu navečer s upaljenim 55-inčnim OLED televizorom, kutnom garniturom i LED drvcem',
  },
  {
    id: 'sleme-g15',
    title: 'Kutak s foteljama za odmor (1. kat)',
    caption: 'Miran dio dnevnog boravka na katu s dvije udobne fotelje, stolićem i toplom podnom lampom.',
    category: 'unutrasnjost',
    categoryLabel: 'Unutrašnjost',
    zone: '1. kat · Kutak za čitanje',
    image: SLEME_IMAGES.kutakFotelje,
    alt: 'Kutak za odmor na 1. katu s dvije fotelje, crnim stolićem i podnom lampom',
  },
  {
    id: 'sleme-g16',
    title: '3. spavaća soba na 1. katu',
    caption: 'Bračni krevet 160 × 200 cm ispod drvenih greda u potkrovlju s radijatorom i pripremljenim ručnicima.',
    category: 'unutrasnjost',
    categoryLabel: 'Unutrašnjost',
    zone: '1. kat · 3. soba',
    image: SLEME_IMAGES.soba3,
    alt: 'Treća spavaća soba na 1. katu u drvenom potkrovlju s bračnim krevetom',
  },
  {
    id: 'sleme-g17',
    title: '4. spavaća soba na 1. katu',
    caption: 'Bračni krevet 180 × 200 cm uz mogućnost postavljanja putnog krevetića za najmlađe goste.',
    category: 'unutrasnjost',
    categoryLabel: 'Unutrašnjost',
    zone: '1. kat · 4. soba',
    image: SLEME_IMAGES.soba4,
    alt: 'Četvrta spavaća soba na 1. katu s bračnim krevetom i drvenom kosinom stropa',
  },
];

export const VIDEO_TOURS: VideoTour[] = [
  {
    id: 'vid-house',
    youtubeId: 'nMonivupB_k',
    title: 'Video obilazak Kuće za odmor „Sleme“',
    subtitle: 'Pogledajte kuću, vanjsku drvenu kupku, objekt za druženje i okruženje u videu.',
    url: 'https://youtu.be/nMonivupB_k',
  },
];

export const AMENITY_GROUPS: AmenityGroup[] = [
  {
    title: 'Grijanje, internet i kućni komfor',
    items: [
      'Besplatni neograničeni 4G Wi-Fi internet',
      '2× klima uređaj inverter (hlađenje i grijanje)',
      'Centralno grijanje na lož ulje kroz cijelu kuću',
      'Peć na drva sa staklenim vratima + pripremljena drva (u prizemlju)',
      'Sef za osobne stvari i besplatan parking za više vozila',
      'Kućni ljubimci su dobrodošli',
    ],
  },
  {
    title: 'Kuhinja, rublje i multimedija',
    items: [
      'Indukcijska ploča, pećnica i mikrovalna pećnica s opremom',
      'Frižider sa zamrzivačem + aperitiv dobrodošlice',
      'Perilica posuđa (+ tablete) i perilica rublja (+ tekući prašak)',
      'Kuhalo za vodu uz čaj, kavu i Nescafé',
      '1× Smart OLED TV 55" + soundbar + Netflix (1. kat)',
      '2× TV ravni ekran 32" (2. soba i blagovaonica)',
    ],
  },
  {
    title: 'Za razonodu djece i odraslih',
    items: [
      'Vanjski trampolin, ljuljačka i tobogan za djecu',
      'Stare drvene boće i nogomet na travnjaku',
      'Društvene igre za večernja okupljanja',
      'Bojanke, puzzle i plišanci za najmlađe goste',
      'Putni krevetić dostupan u 4. sobi na katu',
    ],
  },
];

export const SIGHTS_DISTANCES: DistanceItem[] = [
  {
    place: 'Izletište Zeleni Vir',
    note: 'Poznati kanjon, slap i Vražji prolaz u Skradu',
    distance: '4 km',
  },
  {
    place: 'Muzeji Kula Turanj, Kolarnica i Kuća Delač',
    note: 'Kulturna baština u Brod Moravicama',
    distance: '7 km',
  },
  {
    place: 'Muzej Kaštel Zrinski — Brod na Kupi',
    note: 'Stalni postav Prirodoslovnog muzeja u dolini Kupe',
    distance: '8 km',
  },
  {
    place: 'Izletište Kamačnik',
    note: 'Šetnica uz bistri kanjon i restoran u Vrbovskom',
    distance: '18 km',
  },
  {
    place: 'Centar Velike Zvijeri — Stara Sušica',
    note: 'Multimedijski centar posvećen vuku, risu i medvjedu',
    distance: '23 km',
  },
  {
    place: 'Vidikovci: Perić, Kavranca, Medveja i Orlove stijene',
    note: 'Planinarske i šetne točke iznad Skrada i Kupe',
    distance: 'U okolici',
  },
];

export const RECREATION_DISTANCES: DistanceItem[] = [
  {
    place: 'Rent E-bike',
    note: 'Najam električnih bicikala za šumske staze',
    distance: '3 km',
  },
  {
    place: 'Rent quad',
    note: 'Terenske vožnje šumskim putevima Gorskog kotara',
    distance: '4 km',
  },
  {
    place: 'Sanjkalište Gorski sjaj — Kupjak',
    note: 'Uređeno obiteljsko sanjkalište s pokretnom trakom',
    distance: '8 km',
  },
  {
    place: 'Sanjkalište Ravna Gora',
    note: 'Zimske radosti i uređena staza za sanjkanje',
    distance: '15 km',
  },
  {
    place: 'Sanjkalište Čelimbaša — Mrkopalj',
    note: 'Popularna zimska padina i skijaška staza',
    distance: '18 km',
  },
  {
    place: 'Klizalište Delnice i sanjkalište Petehovac',
    note: 'Dvoransko klizalište (20 km) i planinski vrh Petehovac (21 km)',
    distance: '20 – 21 km',
  },
];
