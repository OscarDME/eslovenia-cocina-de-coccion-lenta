// ─────────────────────────────────────────────────────────────────────────────
// Doc §7: TODO el texto visible de la landing sale de este archivo.
// Los componentes solo leen de aquí; nunca tienen texto propio.
// Idioma: esloveno (sl) — transcreación adaptada al mercado esloveno.
// Convención "*Rich": array de segmentos {t, b?, hi?} para énfasis inline
// (b = negrita, hi = resaltado verde). Se renderiza con RichText.astro.
// ─────────────────────────────────────────────────────────────────────────────

export const copy = {
  metadata: {
    lang: 'sl',
    title: 'Najboljša 5⭐ kuharska knjiga za slow cooker s 141 fantastičnimi recepti',
    description:
      'Želite večerjo brez stresa točno ob 19.00? 141 okusnih, zdravih receptov za slow cooker z običajnimi sestavinami iz trgovine in hitro pripravo. Več kot 16.500 družin že kuha z njimi in jim daje povprečno oceno 5 zvezdic.',
    canonical: 'https://pocasi-kuhajmo.crearis.online',
    ogImage: '/og-cover.webp',
    ogType: 'website',
    ogLocale: 'sl_SI',
    siteName: 'Kuharska knjiga za slow cooker',
  },

  a11y: {
    skipToContent: 'Preskoči na glavno vsebino',
    reviewsRegion: 'Mnenja strank',
    valuePropsRegion: 'Prednosti na kratko',
    footerNav: 'Navigacija v nogi',
    starsLabel: 'zvezdic',
  },

  hero: {
    title: 'Kuharska knjiga za slow cooker',
    subtitle: 'Usesti se za mizo brez stresa in hitenja? O tem sanja vsak!',
    socialProof: {
      strong: 'Več kot 16.500 družin',
      rest: ' že kuha po teh receptih in jim daje povprečno oceno',
      stars: 5,
    },
    ctaPrimary: { label: 'Naroči kot e-knjigo (PDF)', sub: 'ugodneje in takoj v tvojem e-nabiralniku' },
    pricePerRecipe: { pre: 'Samo', amount: '€ 0,07', post: 'na recept' },
    book: {
      title: 'Počasno kuhanje',
      subtitle: 'Enostavno in okusno',
      author: 'Maja Novak',
      badge: '141 receptov',
      spine: 'POČASNO KUHANJE',
    },
    imageAlt: 'Jed iz slow cookerja z mehko govedino in svežo zelenjavo, pripravljena za serviranje',
  },

  valueProps: [
    {
      icon: 'pot',
      title: 'Večerja na mizi točno ob 19.00',
      text: 'Z običajnimi sestavinami iz trgovine in preprostimi, jasnimi navodili.',
    },
    {
      icon: 'clock',
      title: 'Minimalna priprava',
      text: 'Hrano na mizo postaviš dobesedno v nekaj minutah.',
    },
    {
      icon: 'chef',
      title: 'Kuhanje kot pravi šef',
      text: 'Okus kot v vrhunski restavraciji, a pripravljeno kar doma!',
    },
  ],

  story: {
    heading: 'Večerja brez kančka stresa',
    paragraphs: [
      'Se tudi tebi kdaj zatakne, ko moraš izbrati, kaj sploh skuhati za večerjo?',
      'In sredi popoldanskega kaosa po službi preprosto zmanjka časa za nekaj okusnega, raznolikega in zdravega?',
      'Še kako dobro te razumem!',
    ],
    highlightRich: [
      { t: 'Toda danes, zahvaljujoč slow cookerju, v hipu postrežem ' },
      { t: 'vrhunsko okusne jedi', hi: true },
      { t: ' in hkrati ' },
      { t: 'prihranim ogromno časa', hi: true },
      { t: '!' },
    ],
    question: 'Si tudi ti želiš mirno večerjo točno ob 19.00?',
    answer: 'Potem bo mojih 141 zdravih in okusnih receptov prava rešitev zate!',
    closer: 'Preprosto sedeš za mizo in uživaš ob dobri hrani – le kdo si tega ne bi želel?',
    imageAlt: 'Odlično skuhana enolončnica z zelenjavo, ki se še kadi iz slow cookerja naravnost na mizo',
  },

  buyerReviews: {
    heading: 'Kaj pravijo tisti, ki so knjigo že kupili:',
    items: [
      {
        name: 'Marija',
        source: 'Trustpilot',
        rating: 5,
        title: 'Pred kratkim sem vzela vse tri e-knjige…',
        quote:
          'Kupila sem vse e-knjige in sem naravnost navdušena! Že nekajkrat sem kuhala po njih v svojem crock-potu. Vse je tako preprosto in okusno. Rada skuham za nekaj dni vnaprej in obnese se super. Recepti so zelo jasni in čas kuhanja je popolnoma natančen! Komaj čakam številko 4!',
      },
      {
        name: 'Urška Vidmar',
        source: 'Google',
        rating: 5,
        title: 'Zagotovo vredna nakupa!',
        quote:
          'Knjigo sem kupila pred nekaj tedni in bila navdušena takoj, ko sem jo odprla. Polna je odličnih receptov, koraki so popolnoma razloženi, vključno s tem, koliko časa se jed kuha. Na začetku je res priročen seznam receptov. Zagotovo vredna vsakega centa!!',
      },
      {
        name: 'Anja Horvat',
        source: 'Trustpilot',
        rating: 5,
        title: 'Tretja Majina knjiga…',
        quote:
          'Seveda sem si priskrbela tudi tretjo Majino knjigo in spet sem očarana! Njeni recepti so noro okusni, pregledni, s svežimi sestavinami in res presenetljivimi kombinacijami! Daje mi ogromno navdiha in zdaj kuham z še večjim veseljem!',
      },
      {
        name: 'Tjaša',
        source: 'Trustpilot',
        rating: 4,
        title: 'Fantastični recepti',
        quote:
          'Zelo okusne stvari. Že prvi recept mi je uspel do popolnosti, kar pri drugih knjigah ni vedno pravilo. Priporočam iz srca.',
      },
      {
        name: 'Tomaž Z.',
        source: 'Google',
        rating: 5,
        title: 'Najboljša knjiga za počasno kuhanje',
        quote:
          'Vzel sem jo zase in notri je ogromno enostavnih, a noro okusnih receptov. Vse je razloženo korak za korakom z dostopnimi sestavinami. In vedno uspe! To je najboljša knjiga za slow cooker, kar sem jih našel. Toplo priporočam!',
      },
      {
        name: 'Mojca Kranjc',
        source: 'Trustpilot',
        rating: 5,
        title: 'Kupila sem 1. in 2. del za slow cooker…',
        quote:
          'Kupila sem prva dva dela in kakšni recepti so to! Tako so okusni, da priporočam res vsakemu, naj jih vzame in poskusi, v kuhinji je spet zabavno!',
      },
    ],
  },

  inspiration: {
    heading: 'Konec ugibanja, kaj skuhati',
    subheading: 'Ti zveni znano?',
    paragraphs: [
      'Ure in ure brskaš po spletu, da bi našel tisto popolno jed za slow cooker... misliš, da si našel nekaj dobrega, na koncu pa je rezultat? Vodena brozga brez pravega okusa.',
      'Nisi edini!',
      'Ampak gre tudi drugače.',
    ],
    highlight:
      'S to kuharsko knjigo boš isto jed jedel le dvakrat na leto – toliko raznolikosti boš imel v svoji kuhinji.',
    cta: 'Da, vse te recepte želim takoj!',
    priceLabel: 'Samo zdaj za',
    price: '€ 9,90',
  },

  benefits: {
    heading: 'Tvoje prednosti na kratko',
    items: [
      {
        title: '14-dnevna garancija',
        text: 'Nakupuješ brez tveganja. Če ne boš zadovoljen, imaš na voljo 14-dnevno garancijo za celotno vračilo kupnine.',
      },
      {
        title: 'Zdravi in okusni obroki',
        text: 'Jedi z maksimalnim okusom, pripravljene na zdravi osnovi, z veliko zelenjave in brez umetnih polizdelkov.',
      },
      {
        title: 'Preproste sestavine',
        text: 'Vse sestavine za moje recepte najdeš v čisto vsaki lokalni trgovini.',
      },
      {
        title: 'Hitra priprava',
        text: 'Z jasnimi navodili po korakih pripraviš odlično večerjo, ne da bi ure in ure stal za štedilnikom.',
      },
    ],
    categories: [
      'Mehka in sočna kuhana govedina',
      'Presenetljivo okusne juhe',
      'Domača hrana za dušo, kot je rižota, in fantastični recepti s testeninami, piščancem in ribo',
    ],
  },

  bonuses: {
    eyebrow: 'Ekskluzivni bonusi',
    heading: 'Zraven prejmeš 5 brezplačnih bonusov',
    subheading: 'Da bo kuhanje s slow cookerjem še preprostejše – vse to je tvoje takoj ob nakupu, brez doplačila.',
    freeWord: 'GRATIS',
    items: [
      {
        tag: 'Bonus 1',
        title: 'Jedilnik za 4 tedne',
        text: '28 večerij, že vnaprej razporejenih po dnevih. Konec vsakodnevnega vprašanja »kaj pa danes skuham?« – samo odpreš, pogledaš in kuhaš.',
        value: '€ 14,90',
      },
      {
        tag: 'Bonus 2',
        title: 'Samodejni nakupovalni seznami',
        text: 'Za vsak teden že pripravljen seznam, urejen po oddelkih trgovine. V trgovino greš enkrat in ničesar ne pozabiš.',
        value: '€ 9,90',
      },
      {
        tag: 'Bonus 3',
        title: 'Vodnik »Nikoli več vodeno ali brez okusa«',
        text: 'Pregledna tabela časov kuhanja (nizka in visoka stopnja), zlata pravila in trik, kako v slow cooker prilagodiš čisto vsak recept. Konec brozge brez okusa.',
        value: '€ 12,90',
      },
      {
        tag: 'Bonus 4',
        title: 'Vodnik za batch cooking in zamrzovanje',
        text: '»Skuhaj enkrat, jej vso teden.« Kako podvojiš recepte, pametno napolniš zamrzovalne vrečke in koliko časa jedi ostanejo sveže.',
        value: '€ 12,90',
      },
      {
        tag: 'Bonus 5',
        title: 'Zbirka sladic iz slow cookerja',
        text: 'Okoli 25 receptov za sladice, ki jih pripraviš kar v slow cookerju. Prava pika na i vsakega kosila in zajamčen nasmeh za mizo.',
        value: '€ 19,90',
      },
    ],
    totalLabel: 'Skupna vrednost vseh bonusov',
    totalValue: '€ 70,50',
    freeLine: 'Danes je vse to tvoje povsem GRATIS.',
  },

  socialReviews: {
    heading: 'Kaj pravijo ljudje na družbenih omrežjih',
    items: [
      {
        name: 'Karmen Zupan',
        source: 'WhatsApp',
        quote:
          'Tako sem vesela, radič je bil vrhunski, ohrovt prav tako, recept s klobasami pa je absolutni hit. Obožujem domačo hrano. V ponedeljek delam chili con carne s pečenim sladkim krompirjem.',
      },
      {
        name: 'Špela Mlakar',
        source: 'WhatsApp',
        quote:
          'Danes smo spet jedli ješprenj, bil je noro okusen. S tvojimi recepti sem se dobesedno prerodila!',
      },
      {
        name: 'Alja Bizjak',
        source: 'Facebook',
        quote:
          'Noro okusno!! Dodala sem še malo pikantnosti za piko na i. Moj mož je rekel, da je jed vredna restavracije!!',
      },
      {
        name: 'Katja Golob',
        source: 'Facebook',
        quote:
          'Včeraj sem dobila knjigo in danes takoj skuhala paradižnikovo juho. Moji fantje so jo 100% odobrili, tako da zagotovo pride na redni jedilnik.',
      },
      {
        name: 'Klara Kolar',
        source: 'Facebook',
        quote: 'Danes sem naredila piščančjo soto juho, res je huda!!!!!',
      },
      {
        name: 'tomaz_m',
        source: 'Instagram',
        quote: 'Zelo dobra knjiga z odličnimi recepti.',
      },
    ],
  },

  showcase: {
    heading: 'Čas je, da doma požanješ aplavz!',
    items: [
      { title: 'Meso, ki se stopi v ustih', imageAlt: 'Mehko meso iz slow cookerja s korenčkom in zelišči' },
      { title: 'Fantastične juhe', imageAlt: 'Sveža, kremasta juha, pripravljena v slow cookerju' },
    ],
  },

  finalCta: {
    kicker: 'Postani masterchef za slow cooker brez truda!',
    heading: 'Naj slow cooker preobrazi tvojo kuhinjo!',
    lead: 'Izberi okusno, zdravo in preprosto domačo hrano.',
    paragraphs: [
      'Spremeni svoj način kuhanja z mojimi recepti. Odkrij skrbno izbrane jedi, pametne kuhinjske trike in uživaj v okusnih večerjah brez odvečnega stresa.',
      'Navdih najdeš že danes in si prihraniš ure iskanja receptov ter dolge ure pred štedilnikom!',
    ],
    cta: 'Naroči to neverjetno knjigo zdaj',
    ctaNote: '14-dnevna garancija! Nikoli več ne razmišljaj, kaj skuhati!',
    imageAlt: 'Kuharska knjiga za slow cooker poleg sveže skuhane jedi, ki se kadi',
  },

  ratings: {
    heading: 'Ocene',
    items: [
      {
        platform: 'Trustpilot',
        score: '4,8',
        max: '5',
        count: '208',
        countLabel: 'mnenj',
        note: 'Preverjen profil',
      },
      {
        platform: 'Google',
        score: '4,8',
        max: '5',
        count: '89',
        countLabel: 'mnenj',
        note: 'Medijska agencija',
      },
    ],
  },

  testimonials: {
    heading: 'Še več mnenj o mojih receptih',
    items: [
      {
        title: 'Vsi pojedo porcije do konca!',
        quote:
          'Odkar kuham po tvoji knjigi, celo moji najstniki pojedo vse brez pritoževanja, čisto vse jim je všeč!',
      },
      {
        title: 'Ostane mi le še, da izberem',
        quote:
          'Preprosto fantastično! Izbira je tako velika, da samo prelistam nekaj strani in že vem, kaj okusnega bom postavila na mizo.',
      },
      {
        title: 'Čisti top!',
        quote:
          'Nikoli si nisem mislila, da lahko tako okusno kuham s tako malo truda. Čisti top!',
      },
    ],
    cta: 'Naroči zdaj',
  },

  about: {
    heading: 'Nekaj več o meni...',
    name: 'Maja Novak',
    intro: 'Živijo, sem Maja Novak in sem zaprisežena oboževalka slow cookerja',
    paragraphs: [
      'Pred leti sem slow cooker dobila za darilo in se dobesedno "okužila" s čarovnijo počasnega kuhanja.',
      'Zdaj že več kot 14 let pogumno eksperimentiram in aparat uporabljam vsaj 3 do 4-krat na teden.',
      'Sem poročena in imam dva najstnika; naj živi norišnica z odraščajočimi otroki, različnimi urniki za šolo in službo ter stotinami treningov. Brez slow cookerja bi bila večerja v naši družini veliko bolj zapletena in stresna naloga!',
      'Želiš izvedeti več o meni, moji knjigi ali naši skupnosti za počasno kuhanje? Napiši mi e-sporočilo, z veseljem ti pomagam!'
    ],
    cta: 'DA, želim začeti kuhati po knjigi',
    imageAlt: 'Sveža in barvita jed, z ljubeznijo pripravljena doma v slow cookerju',
  },

  closing: {
    heading: 'Recepti v knjigi',
    primaryCta: 'Naroči knjigo',
    altCta: 'Ne, raje bi samo e-knjige',
  },

  footer: {
    brand: 'Kuharska knjiga za slow cooker',
    author: 'avtorice Maje Novak',
    tagline: 'Kuhanje brez stresa, zdravo in okusno — 141 receptov, ki vedno uspejo.',
    copyright: '© 2026 Mamsatwork · Vse pravice pridržane.',
    links: [
      { label: 'Splošni pogoji', href: '#' },
      { label: 'Politika zasebnosti', href: '#' },
      { label: 'Kontakt', href: '#' },
    ],
  },
};