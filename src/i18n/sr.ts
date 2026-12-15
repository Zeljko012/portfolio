// Sav tekst srpske verzije. Menjaj ovde, ne u komponentama.
export const sr = {
  lang: 'sr',
  locale: 'sr_RS',
  path: '/',
  altPath: '/en/',
  altLabel: 'EN',
  altName: 'English',

  meta: {
    title: 'Željko Prović | AI asistenti i sajtovi za male firme',
    description:
      'Pravim AI asistente koji odgovaraju kupcima i zakazuju termine 24 sata dnevno, i sajtove koji prodaju. Isprobajte agenta uživo. Požarevac, rad na daljinu.',
  },

  nav: {
    skip: 'Preskoči na sadržaj',
    work: 'Radovi',
    cert: 'Sertifikat',
    services: 'Usluge',
    contact: 'Kontakt',
    menu: 'Meni',
    langSwitch: 'Promeni jezik na engleski',
  },

  sheet: 'List',
  of: 'od',

  hero: {
    title: 'Pravim AI asistente i sajtove za male firme',
    sub: 'Asistent koji odgovara kupcima i zakazuje termine 24 sata dnevno, i sajt koji prodaje.',
    ctaAgent: 'Isprobaj mog AI agenta',
    ctaContact: 'Kontaktiraj me',
    badge: 'Agent Games 2026, sertifikat i preporuka direktora Agentplace‑a',
    tbName: 'Željko Prović',
    tbPlace: 'Požarevac, Srbija · CET',
    tbRole: 'AI asistenti · sajtovi',
    tbDrawn: 'Crtao',
    tbPlaceLabel: 'Mesto',
    tbSubject: 'Predmet',
  },

  // Ilustracija u hero-u: skraćen primer razgovora, nije snimak.
  demo: {
    label: 'Primer razgovora (ilustracija)',
    customer: 'Kupac',
    agent: 'Agent',
    m1: 'Spavam na boku i bole me ramena. Koji dušek da uzmem?',
    m2: 'Za spavanje na boku treba vam dušek koji popusti ispod ramena. Evo dva predloga, sa cenama i iskrenim poređenjem.',
    m3: 'Mogu li da ih probam u salonu u subotu?',
    m4: 'Slobodan je termin u subotu u 10:30. Rezervisano, potvrda vam stiže mejlom.',
    dimAlways: '24 h dnevno',
    callCal: 'Cal.com termin',
    callSheets: 'Google Sheets',
    callMail: 'Gmail potvrda',
  },

  agent: {
    title: 'Isprobajte agenta koji radi uživo',
    lead: 'AI vodič za izbor dušeka za Harvest Green Mattress. Napravljen za 72 sata na hakatonu Agent Games: Main Street Edition (Agentplace), decembar 2026, kategorija Mattress & Sleep.',
    points: [
      'Preporučuje dušek sa stvarnim cenama i iskrenim poređenjem.',
      'Odgovara tekstom ili glasom.',
      'Zakazuje posetu salonu u stvarnim slobodnim terminima.',
      'Drugi, interni agent upisuje svaki kontakt u Google Sheets, zakazuje termin u Cal.com-u i šalje mejl potvrde. Kupac može da proveri rezervaciju po broju.',
    ],
    stat: 'Jedan od 118 završenih agenata od 427 prijavljenih učesnika.',
    cta: 'Otvori agenta',
    ctaNote: 'otvara se u novom tabu',
    note: 'Konceptni agent, nije povezan sa firmom Harvest Green Mattress.',
    tools: 'Alati',
    flowCustomer: 'Kupac',
    flowAgent: 'Agent za kupce',
    flowInternal: 'Interni agent',
    flowOut: ['Cal.com', 'Google Sheets', 'Gmail'],
    dimBuild: '72 h izrada',
  },

  work: {
    title: 'Radovi',
    visit: 'Otvori sajt',
    problem: 'Problem',
    did: 'Šta sam uradio',
    result: 'Rezultat',
    tools: 'Alati',
    juta: {
      name: 'Juta Svet',
      kind: 'Prodavnica klijenta, sa Shopify-ja na sopstveni sajt',
      problem: 'Dobavljač jutanih užadi imao je prodavnicu na Shopify-ju, a cene zavise od debljine i dužine.',
      did: [
        'Prebacio sam prodavnicu na sopstveni sajt sa 30 proizvoda i cenama koje se računaju po debljini i dužini.',
        'Skripte pretvaraju Shopify izvoz u katalog i prave 301 preusmerenja za svaku staru adresu, da stari linkovi i Google rezultati rade.',
        'Cena se proverava na serveru za svaku porudžbinu; proizvodi bez cene otvaraju popunjen upit za ponudu.',
      ],
      alt: 'Početna strana sajta Juta Svet',
    },
    lumora: {
      name: 'Lumora',
      kind: 'Moja prodavnica',
      problem: 'Mesečna pretplata na Shopify za prodavnicu dekoracija za dom.',
      did: [
        'Shopify prodavnicu zamenio sam sopstvenim sajtom i ukinuo mesečnu pretplatu.',
        'Plaćanje pouzećem, mejl meni i potvrda kupcu za svaku porudžbinu, ručno podešen SEO.',
      ],
      result: [
        { value: '≈44', label: 'porudžbine mesečno' },
        { value: '28', label: 'kupovina za 30 dana iz jedne Meta kampanje' },
      ],
      alt: 'Početna strana prodavnice Lumora',
    },
    admin: {
      name: 'Lumora Admin',
      kind: 'Aplikacija za porudžbine (PWA)',
      lead: 'Koriste je obe prodavnice. Instalira se na telefon iz pregledača.',
      flow: ['Porudžbina', 'Pakovanje', 'Kurir', 'Naplata pouzećem'],
      extras: ['nalepnice u PDF-u', 'povraćaji', 'pregled prodaje', 'obaveštenje na telefon za svaku porudžbinu'],
      placeholder: 'Screenshot-ovi sa telefona stižu uskoro',
    },
    smallTitle: 'Manji projekti',
    small: [
      { name: 'Petzy', note: 'u izradi · Next.js prodavnica personalizovane opreme za ljubimce', url: 'https://petzy-nu.vercel.app' },
      { name: 'FarmFlow', note: 'alat za 3D print farmu', url: 'https://farmflow-mu.vercel.app' },
    ],
  },

  cert: {
    title: 'Sertifikat i preporuka',
    certLabel: 'Sertifikat o završetku',
    certText: 'Agent Games: Main Street Edition, Agentplace, 4–7. decembar 2026, ID AG‑MS‑055. Potpisao Uladzislau Yanchanka, CEO Agentplace‑a.',
    certAlt: 'Sertifikat o završetku Agent Games: Main Street Edition za Željka Provića',
    letterLabel: 'Pismo preporuke',
    letterText: 'Pismo preporuke direktora Agentplace‑a.',
    letterAlt: 'Pismo preporuke Uladzislaua Yanchanke, direktora Agentplace‑a',
    open: 'Otvori PDF',
    quote:
      'Shipping a complete, public product in 72 hours takes focus, sound judgment about scope, and the ability to turn a real customer problem into something people can actually use. Željko demonstrated all three.',
    quoteBy: 'Uladzislau Yanchanka, CEO, Agentplace',
    translation:
      'Prevod: „Da se za 72 sata napravi i javno objavi kompletan proizvod potrebni su fokus, dobra procena obima posla i sposobnost da se stvaran problem kupca pretvori u nešto što ljudi zaista mogu da koriste. Željko je pokazao sve troje.“',
  },

  services: {
    title: 'Usluge',
    lead: 'Cena po dogovoru, ponuda za 24 sata.',
    colPos: 'Poz.',
    colItem: 'Usluga',
    colDetail: 'Šta dobijate',
    colPrice: 'Cena',
    price: 'po dogovoru',
    items: [
      {
        name: 'AI asistent za sajt ili Instagram',
        detail: 'Odgovara na pitanja kupaca, skuplja kontakte i zakazuje termine.',
      },
      {
        name: 'Sajt ili online prodavnica',
        detail: 'Brz sajt koji prodaje, sa porudžbinama na mejl i potvrdom kupcu.',
      },
      {
        name: 'Održavanje i izmene',
        detail: 'Mesečno: izmene, novi proizvodi, provera da sve radi.',
      },
    ],
    cta: 'Zatraži ponudu',
  },

  process: {
    title: 'Kako radim',
    steps: [
      { name: 'Kratak razgovor', detail: 'Pričamo o vašoj firmi i šta kupci najčešće pitaju.' },
      { name: 'Besplatan demo', detail: 'Pravim demo za vašu firmu, da vidite kako radi pre bilo kakve obaveze.' },
      { name: 'Izrada', detail: 'Pravim asistenta ili sajt i povezujem ga sa alatima koje već koristite.' },
      { name: 'Puštanje u rad i održavanje', detail: 'Pokrećemo, pratim kako radi i menjam šta treba.' },
    ],
  },

  about: {
    title: 'O meni',
    text: [
      'Pravim online prodavnice, AI asistente i alate koji olakšavaju posao malim firmama. Imam i svoju online prodavnicu, pa znam šta vlasniku zaista treba.',
      'Pre programiranja sam godinama radio u prodaji (Sport Vision, Renault i Dacia), pa razumem šta kupac pita pre nego što kupi, i tako pravim agente.',
    ],
    photoAlt: 'Željko Prović',
    place: 'Požarevac, Srbija (CET), radim na daljinu',
  },

  contact: {
    title: 'Javite se',
    lead: 'Napišite par reči o vašoj firmi. Odgovaram u roku od 24 sata.',
    name: 'Ime',
    reach: 'Mejl ili telefon',
    message: 'Poruka',
    messagePh: 'Npr. imam frizerski salon i želim da kupci mogu sami da zakažu termin.',
    honeypot: 'Ostavite ovo polje prazno',
    send: 'Pošalji poruku',
    sending: 'Šaljem…',
    success: 'Hvala, javiću se u roku od 24 sata.',
    errorGeneric: 'Poruka nije poslata. Pokušajte ponovo ili mi pišite direktno na mejl.',
    errorRate: 'Poslali ste više poruka zaredom. Sačekajte malo ili mi pišite direktno na mejl.',
    errorFields: 'Popunite ime, mejl ili telefon i poruku.',
    direct: 'Direktno',
    email: 'Mejl',
    phone: 'Telefon',
    viber: 'Viber',
    whatsapp: 'WhatsApp',
  },

  footer: {
    rights: 'Sva prava zadržana.',
    top: 'Na vrh',
  },
};

export type Dict = typeof sr;
