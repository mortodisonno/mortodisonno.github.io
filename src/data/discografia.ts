export interface Track {
  file: string;
  title: string;
}

export interface Album {
  title: string;
  anno?: number;
  etichetta?: string;
  tipo?: string;
  cover?: string;
  dir: string;
  tracks: Track[];
}

export const albums: Album[] = [
  {
    title: 'SPLIT',
    anno: 2026,
    tipo: 'EP',
    etichetta: 'søvn VII split w.tielo',
    cover: 'sovn/sovn-vii/tielosovnbc.jpg' ,
    dir: 'sovn/sovn-vii',
    tracks: [
      { file: 'A1-krikalev.mp3', title: 'A1 космонавт крикалёв, у нас хорошая новость и плохая новость' },
      { file: 'B1-the_line.mp3', title: 'B1 - The Line' },
      { file: 'B2-we_have_lost.mp3', title: 'B2 - We Have Lost' },
      { file: 'B3-many_wishes.mp3', title: 'B3 - Many Wishes' },
    ],
  },

  {
    title: 'the light that bleeds',
    anno: 2026,
    tipo: 'EP',
    etichetta: 'søvn VI',
    cover: 'sovn/sovn-vi/cover.png' ,
    dir: 'sovn/sovn-vi',
    tracks: [
      { file: '01-the-light-that-bleeds.mp3', title: 'the light that bleeds out' },
      { file: '02-the-light-that-bleeds.mp3', title: 'the light that bleeds in' },
    ],
  },
  
  {
    title: 'aionion anapausin dos autois, o daimona, kai lampsei autois skotos aionion',
    anno: 2026,
    tipo: 'EP',
    etichetta: 'søvn V',
    cover: 'sovn/sovn-v/cover.jpg' ,
    dir: 'sovn/sovn-v',
    tracks: [
      { file: '01-aionion-anapausin-dos-autois-o-daimona.mp3', title: 'aionion anapausin dos autois, o daimona' },
      { file: '02-kai-lampsei-autois-skotos-aionion.mp3', title: 'kai lampsei autois skotos aionion' },
    ],
  },

{
  title: 'vendt tilbake til søvn',
  anno: 2025,
  tipo: 'compilation',
  etichetta: 'søvn EPs from I to IV',
  cover: 'sovn/vendt_tilbake_til_sovn/cover.jpg' ,
  dir: 'sovn/vendt_tilbake_til_sovn',
  tracks: [
    { file: '01-slowdowns.mp3', title: 'slowdowns' },
    { file: '02-never-far-apart-again-promise.mp3', title: 'never far apart again, promise?' },
    { file: '03-veritas-sub-angue-latet.mp3', title: 'veritas sub angue latet' },
    { file: '04-the-sky-would-be-too-narrow-for-me.mp3', title: 'the sky would be too narrow for me, to contain ne within it' },
    { file: '05-hul-gil.mp3', title: 'hul-gil' },
    { file: '06-le-pese-nerfs.mp3', title: 'le pèse-nerfs' },
    { file: '07-and-i-bore-thy-divine-bones.mp3', title: '...and i bore thy divine bones to shatter upon the shivered plains of heaven' },
    { file: '08-the-conquering-worm.mp3', title: 'the conquering worm' },
    { file: '09-so-spake-th-apostate-angel.mp3', title: "so spake th' apostate angel" },
    { file: '10-behind-the-wheel-depeche-mode-cover.mp3', title: 'behind the wheel (depeche mode cover)' },
  ],
},

{
  title: 'SUPERVOIDS',
  anno: 2023,
  tipo: 'album',
  etichetta: 'musica orizzontale',
  cover: 'supervoids/cover.jpg' ,
  dir: 'supervoids',
  tracks: [
    { file: '01-ho-sonno-e-dormo-in-un-supervuoto-ft-cicvta-x-iomento.mp3', title: '(ho sonno e) dormo in un supervuoto ft. cicvta x iomento' },
    { file: '02-megaparsec.mp3', title: 'megaparsec' },
    { file: '03-dimenticare.mp3', title: 'dimenticare' },
    { file: '04-al-culmine-primo-vertice.mp3', title: 'al culmine (primo vertice)' },
    { file: '05-effetto-sachs-wolfe.mp3', title: 'effetto sachs-wolfe' },
    { file: '06-al-culmine-secondo-vertice.mp3', title: 'al culmine (secondo vertice)' },
    { file: '07-supernova-ft-gelogelido.mp3', title: 'supernova ft. gelogelido' },
    { file: '08-non-e-un-sogno-e-un-ricordo.mp3', title: '(non è un sogno) è un ricordo' },
  ],
},


{
  title: 'contralba',
  anno: 2022,
  tipo: 'single w. GeloGelido, CIVUTA',
  cover: 'contralba/cover.jpg',
  dir: 'contralba',
   tracks: [
    { file: 'contralba.mp3', title: 'Contralba'},
  ],
},


{
  title: 'disclosure or devotion',
  anno: 2022,
  tipo: 'COLLAB EP w. NXPTNE',
  etichetta: 'musica orizzontale',
  cover: 'disclosure_or_devotion/cover.png',
  dir: 'disclosure_or_devotion',
   tracks: [
    { file: 'disclosure_or_devotion.mp3', title: 'disclosure or devotion'},
    { file: 'interlude.mp3' , title: 'interlude'}, 
    { file: 'supersonic_eye.mp3' , title: 'supersonic eye'},
  ],
},

{
  title: 'remixes / reworks 14-19',
  anno: 2020,
  tipo: 'compilation',
  cover: 'remixes-reworks-14-19/cover.jpg' ,
  dir: 'remixes-reworks-14-19',
  tracks: [
    { file: 'albicocche-uragano.mp3', title: 'albicocche (uragano)' },
    { file: 'cuore-di-carta-gelogelido.mp3', title: 'cuore di carta (gelogelido)' },
    { file: 'fantasmi-nel-frigorifero-cabrera.mp3', title: 'fantasmi nel frigorifero (cabrera)' },
    { file: 'flash-diving-ennui-rework-ft-internet-breakfast.mp3', title: 'flash diving (ennui REWORK w. internet breakfast)' },
    { file: 'float-byenow.mp3', title: 'float (byenow)' },
    { file: 'know-it-better-lettere-da-un-occupante.mp3', title: "know it better (lettere da un'occupante)" },
    { file: 'maniche-corte-rework.mp3', title: 'maniche corte (rework)' },
    { file: 'nuovo-e-diverso-da-te-gli-altri.mp3', title: 'nuovo e diverso da te (gli altri)' },
    { file: 'retrieval-of-nxptn-mars.mp3', title: 'retrieval of (nxptn mars)' },
  ],
},

{
  title: 'sabbia/cielo',
  anno: 2022,
  tipo: 'double single',
  etichetta: 'musica orizzontale',
  cover: 'sabbiacielo/cover.jpg',
  dir: 'sabbiacielo',
   tracks: [
    { file: 'cielo.mp3', title: 'cielo' },
    { file: 'sabbia.mp3', title: 'sabbia' } ,
  ],
},


{
  title: 'aphairesis',
  anno: 2019,
  tipo: 'EP',
  cover: 'aphairesis/cover.png',
  dir: 'aphairesis', 
   tracks: [
    { file: 'A1.mp3', title: 'A1' },
    { file: 'A2.mp3', title: 'A2' },
    { file: 'B1.mp3', title: 'B1' },
    { file: 'B2.mp3', title: 'B2' },
  ],
}, 

{
  title: 'Ὕπnos (hypnos)',
  anno: 2017,
  tipo: 'album',
  cover: 'hypnos/cover.png' ,
  dir: 'hypnos',
  tracks: [
    { file: '01-pathos.mp3', title: 'Πάθος (pathos)' },
    { file: '02-lissa.mp3', title: 'Λύσσα (lissa)' },
    { file: '03-thanatos.mp3', title: 'Θάνατος (thánatos)' },
    { file: '04-kinisi.mp3', title: 'Κίνηση (kínisi)' },
    { file: '05-hybris.mp3', title: 'Ὕβρις (hybris)' },
    { file: '06-nuovo-e-diverso-da-te-gli-altri-remix.mp3', title: 'nuovo e diverso da te (gli altri REMIX)' },
  ],
},

{
  title: 'le troisiéme choix',
  anno: 2016,
  etichetta: 'twenty wax records',
  cover: 'le-troixieme-choix/cover.jpg' ,
  dir: 'le-troixieme-choix',
  tracks: [
    { file: '01-s-cioran-ouverture.mp3', title: 's. cioran, ouverture' },
    { file: '02-la-fin-sonata-marche-funebre.mp3', title: 'la fin, sonata (marche funèbre)' },
    { file: '03-cycles-des-quintes-prelude-s.mp3', title: 'cycles des quintes, prélude(s)' },
    { file: '04-interlude.mp3', title: 'interlude' },
    { file: '05-in-ignem-aeternum-polonaise.mp3', title: 'in ignem aeternum, polonaise' },
    { file: '06-comtesse-d-apponyi-nocturne.mp3', title: "comtesse d'apponyi, nocturne" },
    { file: '07-ennui-finale.mp3', title: 'ennuì, finale' },
    { file: '08-flash-diving-ennui-rework-bonus.mp3', title: 'flash diving (ennui REWORK w. internet breakfast)' },
  ],
},

{
  title: 's. cioran',
  anno: 2016,
  tipo: 'EP',
  cover: 's-cioran/cover.jpg' ,
  dir: 's-cioran',
  tracks: [
    { file: '01-s-cioran.mp3', title: 's. cioran' },
    { file: '02-apoptosi.mp3', title: 'apoptosi' },
  ],
},

{
  title: 'apoptosi EP',
  anno: 2015,
  tipo: 'EP',
  cover: 'apoptosi-ep/cover.jpg' ,
  dir: 'apoptosi-ep',
  tracks: [
    { file: '01-canzone-opaca-dove-non-pesa-l-aria.mp3', title: "canzone opaca (dove non pesa l'aria) w. luca mele" },
    { file: '02-inchiostro-blues.mp3', title: 'inchiostro blues' },
    { file: '03-naufraghi.mp3', title: 'naufraghi' },
    { file: '04-capo-verde.mp3', title: 'capo verde' },
    { file: '05-anna-mi-ha-insegnato-come-nascondersi.mp3', title: 'anna mi ha insegnato come nascondersi' },
  ],
},

{
  title: 'capo verde',
  anno: 2015,
  tipo: 'EP',
  cover: 'capo-verde/cover.jpg' ,
  dir: 'capo-verde',
  tracks: [
    { file: '01-capo-verde.mp3', title: 'capo verde' },
    { file: '02-naufraghi.mp3', title: 'naufraghi' },
  ],
},

{
  title: 'come diventare buoni e tornare a casa',
  anno: 2014,
  etichetta: 'AMICONI BOOKING',
  tipo: 'SPLIT w. a morning loss',
  cover: 'come-diventare-buoni-e-tornare-a-casa-split/cover.jpg' ,
  dir: 'come-diventare-buoni-e-tornare-a-casa-split',
  tracks: [
    { file: '01-effe.mp3', title: 'effe' },
    { file: '02-perduta-memoria.mp3', title: '(perduta) memoria' },
    { file: '03-per-tornare-a-casa.mp3', title: 'per tornare a casa' },
    { file: '04-come-diventare-buoni.mp3', title: 'a morning loss - come Diventare Buoni' },
    { file: '05-eroine-letterarie.mp3', title: 'a morning loss - eroine letterarie' },
    { file: '06-il-ripresino.mp3', title: 'a morning loss - il ripresino' },
  ],
},

{
  title: 'sonno ep',
  anno: 2014,
  tipo: 'EP',
  cover: 'sonno-ep/cover.jpg' ,
  dir: 'sonno-ep',
  tracks: [
    { file: '01-parigi.mp3', title: 'parigi' },
    { file: '02-4-luglio.mp3', title: '4 luglio' },
    { file: '03-specchio.mp3', title: 'specchio' },
    { file: '04-vertigine.mp3', title: 'vertigine' },
    { file: '05-nuvole.mp3', title: 'nuvole' },
  ],
},
];
