export type Treatment = {
  name: string
  duration: string
  price: string
  description: string
}

export const bodyTreatments: Treatment[] = [
  {
    name: "Relaxant profund",
    duration: "55 min",
    price: "65 €",
    description:
      "Massatge corporal per alliberar tensions acumulades i recuperar una sensació de calma profunda.",
  },
  {
    name: "Descàrrega",
    duration: "45 min",
    price: "55 €",
    description:
      "Sessió enfocada a descarregar la musculatura i alleujar la fatiga del dia a dia.",
  },
  {
    name: "Bio-drenant",
    duration: "55 min",
    price: "65 €",
    description:
      "Massatge suau i rítmic per afavorir el drenatge i alleugerir la sensació de pesadesa.",
  },
  {
    name: "Reflexologia podal",
    duration: "45 min",
    price: "50 €",
    description:
      "Treball reflexològic als peus per estimular l'equilibri general del cos.",
  },
  {
    name: "Anticel·lulític",
    duration: "55 min",
    price: "65 €",
    description:
      "Tractament corporal per millorar l'aspecte de la pell i activar la circulació.",
  },
  {
    name: "Dolça mare",
    duration: "55 min",
    price: "65 €",
    description:
      "Massatge pensat per acompanyar l'embaràs a partir del segon trimestre: esquena, cames i descans.",
  },
]

export const faceTreatments: Treatment[] = [
  {
    name: "Essències del Mediterrani",
    duration: "60 min",
    price: "65 €",
    description:
      "Facial Yipsophilia amb exfoliació depurativa. Tonifica, remineralitza i oxigena la pell.",
  },
  {
    name: "Bio contorn d'ulls",
    duration: "50 min",
    price: "60 €",
    description: "Tractament drenant per a bosses i il·luminador de la mirada.",
  },
  {
    name: "Facial express",
    duration: "30 min",
    price: "40 €",
    description:
      "Massatge facial per alliberar tensions musculars i retornar lluminositat.",
  },
]

export const rituals: Treatment[] = [
  {
    name: "Bio Detox Bamboo",
    duration: "100 min",
    price: "120 €",
    description:
      "Tractament depuratiu, drenant i nutritiu, amb exfoliació i massatge detoxificant.",
  },
  {
    name: "Calma",
    duration: "55 min",
    price: "70 €",
    description:
      "Moviments llargs i harmònics, al ritme de les onades. Indicat per a persones amb dolors crònics.",
  },
  {
    name: "Viatge a l'Índia",
    duration: "55 min",
    price: "75 €",
    description:
      "Herbes aromàtiques i saquets de lli, inspirat en la medicina ayurveda. Drena, afavoreix el retorn venós i alleuja tensions.",
  },
  {
    name: "Canyes de bamboo",
    duration: "55 min",
    price: "80 €",
    description:
      "Remodela la silueta amb oleomacerats de romaní, extractes de bamboo i mantega de karité.",
  },
  {
    name: "Màgic",
    duration: "75 min",
    price: "75 €",
    description:
      "Equilibri de gemmes i radiestèsia, amb reflexologia i massatge cranial.",
  },
  {
    name: "Gotes essencials",
    duration: "75 min",
    price: "85 €",
    description: "Massatge amb olis essencials i aromateràpia.",
  },
  {
    name: "Bio Exfoliació",
    duration: "70 min",
    price: "75 €",
    description:
      "Peeling corporal i facial. Depura, elimina toxines i nodreix la pell.",
  },
  {
    name: "Cura",
    duration: "85 min",
    price: "100 €",
    description:
      "La unió de dos serveis molt estimats: relaxant profund i un tastet facial.",
  },
]

export type Product = {
  name: string
  points: string[]
}

export type ProductGroup = {
  id: string
  title: string
  intro: string
  products: Product[]
  imageLabel: string
}

export const productGroups: ProductGroup[] = [
  {
    id: "neteja",
    title: "Netejador, tònic i sèrum",
    intro:
      "Primer pas de la rutina facial Sanna: netejar, equilibrar i preparar la pell cada dia.",
    imageLabel: "Foto de Sabes de bambú i Llet virginal bambú",
    products: [
      {
        name: "Sabes de bambú",
        points: [
          "Bio neteja remineralitzant profunda",
          "Afina el porus, suavitza taques i aporta un efecte més llis",
          "Detoxifica i regula la secreció sebàcia",
          "Acompanya la regeneració nocturna de la dermis",
        ],
      },
      {
        name: "Llet virginal bambú",
        points: [
          "Loció balsàmica d'aroma terapèutica per polvoritzar al matí",
          "Refresca, nodreix, oxigena i purifica",
          "Descongestiona la zona ocular",
          "Bio netejador per a pells sensibles",
        ],
      },
    ],
  },
  {
    id: "oleoserum",
    title: "Oleosèrum",
    intro:
      "Oli facial per nodrir, calmar i retornar lluminositat a la pell.",
    imageLabel: "Foto de l'oleosèrum Sanna",
    products: [
      {
        name: "Oli revitalitzant",
        points: [
          "Nutritiu, hiperhidratant, antioxidant i rejovenidor",
          "Calma, repara i aporta elasticitat i lluminositat",
          "Regula pells seques i grasses",
          "Es pot barrejar amb la resta de productes de la línia",
        ],
      },
    ],
  },
  {
    id: "sensibilitat",
    title: "Pells sensibles",
    intro:
      "Productes calmants per a pells reactives, seques o que necessiten més confort.",
    imageLabel: "Foto dels productes per a pell sensible",
    products: [
      {
        name: "El bàlsam",
        points: [
          "Protecció i reparació intensa de l'epidermis",
          "Hidrata, nodreix i regenera pells aspres, seques o esquerdades",
          "Alleuja pells vermelloses, reactives i atòpiques",
          "Ideal per a contorn d'ulls i llavis, i per a dies de fred o vent",
        ],
      },
      {
        name: "Micronitzat dermo-calmant",
        points: [
          "Calma vermellors, picor i irritació",
          "Suavitza, drena, depura i redueix brillantors",
          "Pensat per a pells sensibles, acneiques, amb cuperosi, rosàcia o atòpia",
        ],
      },
    ],
  },
  {
    id: "emulsions",
    title: "Emulsions que hidraten i nodreixen",
    intro: "Cremes facials Sanna per hidratar, reafirmar i unificar el to.",
    imageLabel: "Foto de les emulsions facials Sanna",
    products: [
      {
        name: "Crema facial hidro nutrient",
        points: [
          "Acció emol·lient i antioxidant",
          "Calma, suavitza, repara i enforteix la pell",
          "Aporta lluminositat, elasticitat i resistència als capil·lars",
        ],
      },
      {
        name: "Emulsió refermant",
        points: [
          "Rejoveneix, aporta lluminositat i fermesa",
          "Propietats tensores i modeladores",
          "Millora el microrelleu cutani i l'aspecte de les ulleres",
        ],
      },
      {
        name: "Crema Complex color",
        points: [
          "Maquillatge natural que matisa, unifica el to i revitalitza",
          "Depura, calma i desintoxica",
          "Protegeix davant la humitat, el fred i el sol",
        ],
      },
    ],
  },
  {
    id: "sol",
    title: "Abans, durant i després del sol",
    intro:
      "Cremes solars de cosmètica natural per preparar, protegir i regenerar la pell.",
    imageLabel: "Foto dels productes solars Sanna",
    products: [
      {
        name: "Crema bioactiva FP6",
        points: [
          "Bronzejador progressiu que prevé i tracta les taques",
          "Regenera i enforteix el fototip; ideal com a aftersun",
          "Regula la secreció sebàcia i les pells acneiques",
        ],
      },
      {
        name: "Bio protector FP20",
        points: [
          "Textura balsàmica amb protecció solar duradora",
          "Condiciona, calma, suavitza i prevé les taques",
          "Millora la funció barrera i és ideal per a l'aire lliure",
        ],
      },
    ],
  },
  {
    id: "cos",
    title: "Cura corporal",
    intro:
      "Emulsions corporals per reafirmar, drenar i cuidar cames, mans i peus.",
    imageLabel: "Foto de les emulsions corporals Sanna",
    products: [
      {
        name: "Fito-emulsió corporal",
        points: [
          "Realça, reafirma i suavitza",
          "Ajuda amb cames cansades i problemes circulatoris",
          "Prevé i tracta la cel·lulitis i les estries",
        ],
      },
      {
        name: "Bio emulsió reparadora",
        points: [
          "Tonifica, alleuja, desestressa i drena",
          "Suavitza mans, ungles, colzes, genolls i peus",
          "Descongestiona en cas d'edema i retenció de líquids",
        ],
      },
    ],
  },
]

export const faqs = [
  {
    question: "Com puc reservar un tractament a Sanna Benestar?",
    answer:
      "Pots reservar en línia des de la botiga o des de la fitxa de cada tractament: tries dia i hora, i pagues amb targeta o al centre. En una mateixa comanda pots afegir diverses reserves, cadascuna amb el seu horari. També pots escriure pel formulari de contacte, per WhatsApp o trucar al 607 57 54 25, o enviar un correu a info@sannabenestar.com.",
  },
  {
    question: "On és el centre de bellesa Sanna?",
    answer:
      "Sanna Benestar és al Carrer Josep Fàbrega i Pou, 32, 17230 Palamós, Girona. Al centre s'hi fan massatges, facials, rituals i assessorament de cosmètica orgànica.",
  },
  {
    question: "Quina és la política de cancel·lació?",
    answer:
      "Si no pots venir, avisa amb un mínim de 24 hores. Si la reserva s'ha pagat amb una targeta regal i cancel·les amb menys de 24 hores, o no et presentes, el servei queda marcat com a realitzat.",
  },
  {
    question: "Feu enviaments de cosmètica natural?",
    answer:
      "Sí. Els productes de cosmètica Sanna es poden recollir al centre de Palamós o demanar amb enviament. Els massatges, facials i rituals es fan al centre.",
  },
  {
    question: "El massatge Dolça mare és per a qualsevol moment de l'embaràs?",
    answer:
      "El massatge Dolça mare està indicat a partir del segon trimestre d'embaràs. Si tens qualsevol dubte o una condició mèdica, consulta-ho abans de reservar.",
  },
  {
    question: "Puc pagar un tractament en línia?",
    answer:
      "Sí. A la botiga pots pagar amb targeta. En els tractaments també pots reservar l'hora i pagar al centre de Palamós.",
  },
  {
    question: "Com funcionen les targetes regal de Sanna?",
    answer:
      "A la pàgina de targetes regal tries un import. Després del pagament reps un codi per correu electrònic i el pots fer servir en una compra de cosmètica o en una reserva de tractament.",
  },
  {
    question: "Cal crear un compte per comprar o reservar?",
    answer:
      "No. Pots comprar i reservar com a convidat amb el correu i el telèfon. El compte és opcional i serveix per consultar comandes, cites i targetes regal.",
  },
]
