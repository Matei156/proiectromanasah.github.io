/* Worksheet mate-in-one puzzles — source positions and game logic.
   Chess legality, check and checkmate detection are handled by chess.js. */

(() => {
  "use strict";

  const hardPuzzles = [
    {
      id: 1,
      title: "Worksheet 1 · Problem 1",
      mate: 1,
      level: "KING'S ACADEMY · BLACK",
      fen: "4r1k1/pp3ppp/3P1n2/8/8/2QB1bP1/PPPK1P1q/R4R2 b - - 0 1",
      line: ["h2h6"],
      description: "Black to move. Find checkmate in one move.",
      hint: "Look for a queen move that uses the h-file and leaves the white king with no escape."
    },
    {
      id: 2,
      title: "Worksheet 1 · Problem 2",
      mate: 1,
      level: "KING'S ACADEMY · BLACK",
      fen: "r1b1k1nr/pppp1pp1/5q2/3P4/4P1Kp/5B1P/PPP3P1/RNBQ3R b - - 0 1",
      line: ["d7d6"],
      description: "Black to move. Find checkmate in one move.",
      hint: "Look at the central pawn move and the squares around the white king."
    },
    {
      id: 3,
      title: "Worksheet 1 · Problem 3",
      mate: 1,
      level: "KING'S ACADEMY · BLACK",
      fen: "r1b1q1kr/ppNnb1pp/5n2/8/3P4/8/PPP2PPP/R1BQKB1R b - - 0 1",
      line: ["e7b4"],
      description: "Black to move. Find checkmate in one move.",
      hint: "The queen has a long diagonal route toward the white king."
    },
    {
      id: 4,
      title: "Worksheet 1 · Problem 4",
      mate: 1,
      level: "KING'S ACADEMY · BLACK",
      fen: "r1b1k2r/ppp1qppp/5B2/3Pn3/8/8/PPP2PPP/RN1QKB1R b - - 0 1",
      line: ["e5f3"],
      description: "Black to move. Find checkmate in one move.",
      hint: "Check the knight's jumping squares close to the white king."
    },
    {
      id: 5,
      title: "Worksheet 2 · Problem 1",
      mate: 1,
      level: "SHUTTERSTOCK SHEET · WHITE",
      fen: "1rkr4/1n1p3p/pQ3pp1/1p6/8/qPp3PB/P1P4P/1KR5 w - - 0 1",
      line: ["b6c6"],
      description: "White to move. Find checkmate in one move.",
      hint: "Look for a forcing queen move that takes away the king's final flight squares."
    },
    {
      id: 6,
      title: "Worksheet 2 · Problem 2",
      mate: 1,
      level: "SHUTTERSTOCK SHEET · WHITE",
      fen: "r3kb1n/pNp1p2p/2n1B3/P2PN1p1/1P6/4P3/3K1P1P/1b5q w - - 0 1",
      line: ["e6d7"],
      description: "White to move. Find checkmate in one move.",
      hint: "The bishop can enter the center with a decisive check."
    },
    {
      id: 7,
      title: "Worksheet 2 · Problem 3",
      mate: 1,
      level: "SHUTTERSTOCK SHEET · WHITE",
      fen: "8/8/8/k7/5B2/1K1B4/8/8 w - - 0 1",
      line: ["f4c7"],
      description: "White to move. Find checkmate in one move.",
      hint: "Coordinate the two bishops with your king to cover every escape square."
    },
    {
      id: 8,
      title: "Worksheet 2 · Problem 4",
      mate: 1,
      level: "SHUTTERSTOCK SHEET · WHITE",
      fen: "1R6/7b/8/2kPK3/2P5/8/3N4/8 w - - 0 1",
      line: ["b8b5"],
      description: "White to move. Find checkmate in one move.",
      hint: "The rook has an open route toward the black king."
    },
    {
      id: 9,
      title: "Worksheet 2 · Problem 5",
      mate: 1,
      level: "SHUTTERSTOCK SHEET · WHITE",
      fen: "8/Q7/2p5/8/2K3B1/1N6/2k5/8 w - - 0 1",
      line: ["a7a2"],
      description: "White to move. Find checkmate in one move.",
      hint: "Use the queen's open file to give a decisive check."
    },
    {
      id: 10,
      title: "Worksheet 2 · Problem 6",
      mate: 1,
      level: "SHUTTERSTOCK SHEET · WHITE",
      fen: "3r3r/1b1kn3/p3pq1b/4Ppn1/6p1/PN1B4/1PR3P1/1K1R2B1 w - - 0 1",
      line: ["d3b5"],
      description: "White to move. Find checkmate in one move.",
      hint: "Look for a bishop check along a long diagonal."
    },
    {
      id: 11,
      title: "Worksheet 2 · Problem 7",
      mate: 1,
      level: "SHUTTERSTOCK SHEET · WHITE",
      fen: "1r3r2/k1p3pp/2Pqb3/3Np3/4R1n1/1B6/PP2QPPP/4K3 w - - 0 1",
      line: ["e4a4"],
      description: "White to move. Find checkmate in one move.",
      hint: "A rook move along the open rank creates the mating net."
    },
    {
      id: 12,
      title: "Worksheet 2 · Problem 8",
      mate: 1,
      level: "SHUTTERSTOCK SHEET · WHITE",
      fen: "4q3/pp1bn1bp/2nk2p1/2p2p2/2B1PP2/2N1B3/PPP3PP/1KR4R w - - 0 1",
      line: ["c3b5"],
      description: "White to move. Find checkmate in one move.",
      hint: "The knight can jump into a square that controls the king's exits."
    },
    {
      id: 13,
      title: "Worksheet 2 · Problem 9",
      mate: 1,
      level: "SHUTTERSTOCK SHEET · WHITE",
      fen: "2b1r2r/p2p1q2/1p2p1n1/1k5p/8/QP4P1/1PP3BP/1K6 w - - 0 1",
      line: ["c2c4"],
      description: "White to move. Find checkmate in one move.",
      hint: "Do not overlook a pawn move: it can give check too."
    }
  ];

  // Easy puzzles transcribed from the two worksheets supplied by the user.
  const easyPuzzles = [
    {
      id: 101,
      title: "Easy · Sheet 1 · Problem 1",
      mate: 1,
      level: "EASY · WHITE TO MOVE",
      fen: "8/8/8/8/8/7k/5K2/6Q1 w - - 0 1",
      line: ["g1g3"],
      description: "White to move. Find checkmate in one move.",
      hint: "Move the queen next to the black king. Your king protects the queen's checking square."
    },
    {
      id: 102,
      title: "Easy · Sheet 1 · Problem 2",
      mate: 1,
      level: "EASY · WHITE TO MOVE",
      fen: "7k/6pp/8/4p2Q/4P3/8/P7/K7 w - - 0 1",
      line: ["h5e8"],
      description: "White to move. Find checkmate in one move.",
      hint: "Look for a queen move to the eighth rank that checks along the rank."
    },
    {
      id: 103,
      title: "Easy · Sheet 1 · Problem 3",
      mate: 1,
      level: "EASY · WHITE TO MOVE",
      fen: "6k1/5p1p/5K1Q/8/8/8/PPP1P3/1q6 w - - 0 1",
      line: ["h6g7"],
      description: "White to move. Find checkmate in one move.",
      hint: "The queen can give check beside the black king. Your king protects that square."
    },
    {
      id: 104,
      title: "Easy · Sheet 1 · Problem 4",
      mate: 1,
      level: "EASY · WHITE TO MOVE",
      fen: "8/8/8/8/8/4K3/7Q/5k2 w - - 0 1",
      line: ["h2f2"],
      description: "White to move. Find checkmate in one move.",
      hint: "Bring the queen beside the black king, where your king protects it."
    },
    {
      id: 105,
      title: "Easy · Sheet 2 · Problem 1",
      mate: 1,
      level: "EASY · WHITE TO MOVE",
      fen: "4k3/8/4K3/8/8/8/R7/8 w - - 0 1",
      line: ["a2a8"],
      description: "White to move. Find checkmate in one move.",
      hint: "Use the rook to check along the eighth rank. Your king covers the escape squares below it."
    },
    {
      id: 106,
      title: "Easy · Sheet 2 · Problem 2",
      mate: 1,
      level: "EASY · WHITE TO MOVE",
      fen: "6k1/5ppp/8/8/8/6P1/5PK1/R7 w - - 0 1",
      line: ["a1a8"],
      description: "White to move. Find checkmate in one move.",
      hint: "The rook can travel up the a-file and check across the eighth rank."
    },
    {
      id: 107,
      title: "Easy · Sheet 2 · Problem 3",
      mate: 1,
      level: "EASY · WHITE TO MOVE",
      fen: "6k1/5p1p/7P/8/8/6P1/2R4K/8 w - - 0 1",
      line: ["c2c8"],
      description: "White to move. Find checkmate in one move.",
      hint: "Move the rook to the eighth rank. The white pawn near the black king covers an escape square."
    },
    {
      id: 108,
      title: "Easy · Sheet 2 · Problem 4",
      mate: 1,
      level: "EASY · WHITE TO MOVE",
      fen: "4k3/R7/8/8/8/3K4/8/7R w - - 0 1",
      line: ["h1h8"],
      description: "White to move. Find checkmate in one move.",
      hint: "Use the rook on the h-file. The other rook controls the black king's seventh-rank escapes."
    },
    {
      id: 109,
      title: "Easy · Sheet 2 · Problem 5",
      mate: 1,
      level: "EASY · WHITE TO MOVE",
      fen: "k7/1pK5/8/8/8/7R/8/8 w - - 0 1",
      line: ["h3a3"],
      description: "White to move. Find checkmate in one move.",
      hint: "Move the rook across the third rank so it checks the black king up the a-file."
    },
    {
      id: 110,
      title: "Easy · Sheet 2 · Problem 6",
      mate: 1,
      level: "EASY · WHITE TO MOVE",
      fen: "8/kppN4/8/8/8/1P6/1KP5/2R5 w - - 0 1",
      line: ["c1a1"],
      description: "White to move. Find checkmate in one move.",
      hint: "Move the rook to the a-file. The knight controls the black king's two diagonal escape squares."
    }
  ];

  const wheelQuestions = [
    {
      label: "Întrebarea 1",
      question: "Completează: „Noi _______ (a termina) tema la matematică.”",
      options: ["terminăm", "am terminat", "terminasem", "vom termina"],
      answer: 0,
      explanation: "„Terminăm” este forma verbului „a termina” la indicativ prezent, persoana I plural."
    },
    {
      label: "Întrebarea 2",
      question: "Conjugă verbul „a merge” la persoana I, singular, la perfect simplu.",
      options: ["mersei", "mergeam", "mersesem", "voi merge"],
      answer: 0,
      explanation: "Forma de perfect simplu, persoana I singular, este „eu mersei”."
    },
    {
      label: "Întrebarea 3",
      question: "Transformă propoziția la condițional-optativ: „Ea învață mai mult.”",
      options: ["Ea ar învăța mai mult.", "Ea a învățat mai mult.", "Ea învățase mai mult.", "Ea va învăța mai mult."],
      answer: 0,
      explanation: "Condițional-optativul prezent se formează aici cu „ar” + infinitivul „învăța”."
    },
    {
      label: "Întrebarea 4",
      question: "Scrie forma negativă a imperativului verbului „a face”, la persoana a II-a, singular.",
      options: ["Nu face!", "Nu fă!", "Nu faci!", "Nu faceți!"],
      answer: 0,
      explanation: "La imperativ negativ, persoana a II-a singular, forma corectă este „nu face!”."
    },
    {
      label: "Întrebarea 5",
      question: "Analizează verbul „am învățat” (mod, timp, persoană, număr).",
      options: ["Indicativ, perfect compus, persoana I, singular sau plural", "Indicativ, imperfect, persoana a III-a, singular", "Conjunctiv, prezent, persoana I, plural", "Condițional-optativ, prezent, persoana a II-a, singular"],
      answer: 0,
      explanation: "„Am învățat” este la indicativ, perfect compus. Forma „am” poate fi atât persoana I singular („eu am”), cât și persoana I plural („noi am”); subiectul stabilește numărul."
    },
    {
      label: "Întrebarea 6",
      question: "Completează: „Eu _______ (a merge) la munte dacă aș avea timp.”",
      options: ["aș merge", "mergeam", "am mers", "voi merge"],
      answer: 0,
      explanation: "„Aș merge” este forma verbului „a merge” la condițional-optativ prezent, persoana I singular."
    },
    {
      label: "Întrebarea 7",
      question: "Identifică verbul la conjunctiv și precizează timpul: „Este important să înveți pentru test.”",
      options: ["să înveți — conjunctiv prezent", "înveți — indicativ prezent", "este — indicativ prezent", "să înveți — conjunctiv perfect"],
      answer: 0,
      explanation: "Forma verbală este „să înveți”, la modul conjunctiv, timpul prezent."
    },
    {
      label: "Întrebarea 8",
      question: "Transformă propoziția la perfect simplu: „Băiatul a plecat la școală.”",
      options: ["Băiatul plecă la școală.", "Băiatul plecase la școală.", "Băiatul pleacă la școală.", "Băiatul va pleca la școală."],
      answer: 0,
      explanation: "„Plecă” este forma verbului „a pleca” la perfect simplu, persoana a III-a singular."
    },
    {
      label: "Întrebarea 9",
      question: "Conjugă verbul „a cânta” la perfect compus, la toate persoanele.",
      options: ["eu am cântat; tu ai cântat; el/ea a cântat; noi am cântat; voi ați cântat; ei/ele au cântat", "eu cântam; tu cântai; el/ea cânta; noi cântam; voi cântați; ei/ele cântau", "eu voi cânta; tu vei cânta; el/ea va cânta; noi vom cânta; voi veți cânta; ei/ele vor cânta", "eu cântai; tu cântăși; el/ea cântă; noi cântarăm; voi cântarăți; ei/ele cântară"],
      answer: 0,
      explanation: "Perfectul compus se formează cu auxiliarul „a avea” la prezent și participiul „cântat”."
    },
    {
      label: "Întrebarea 10",
      question: "Transformă propozițiile la imperativ negativ: „Citește cartea!”, „Aleargă pe hol!”, „Vorbiți în timpul orei!”",
      options: ["Nu citi cartea! Nu alerga pe hol! Nu vorbiți în timpul orei!", "Nu citește cartea! Nu aleargă pe hol! Nu vorbiți în timpul orei!", "Nu citiți cartea! Nu alergați pe hol! Nu vorbi în timpul orei!", "Nu citea cartea! Nu alerga pe hol! Nu vorbiți în timpul orei!"],
      answer: 0,
      explanation: "Imperativul negativ folosește „nu” + forma specifică: „nu citi”, „nu alerga”, respectiv „nu vorbiți”."
    },
    {
      label: "Întrebarea 11",
      question: "Completează: „Vreau să _______ (a merge) la film.”",
      options: ["merg", "merge", "mers", "a merge"],
      answer: 0,
      explanation: "După „să”, verbul este la conjunctiv prezent: „să merg”."
    },
    {
      label: "Întrebarea 12",
      question: "Analizează verbul „aș cânta” (mod, timp, persoană, număr).",
      options: ["Condițional-optativ, prezent, persoana I, singular", "Indicativ, perfect compus, persoana I, singular", "Conjunctiv, prezent, persoana a III-a, plural", "Condițional-optativ, perfect, persoana a II-a, plural"],
      answer: 0,
      explanation: "„Aș cânta” este la condițional-optativ prezent, persoana I singular."
    },
    {
      label: "Întrebarea 13",
      question: "Completează: „Ieri, Maria _______ (a citi) o poveste interesantă.”",
      options: ["a citit", "citește", "citise", "va citi"],
      answer: 0,
      explanation: "În formularea obișnuită a unei acțiuni încheiate, completarea este „a citit” (indicativ, perfect compus)."
    },
    {
      label: "Întrebarea 14",
      question: "Conjugă verbul „a scrie” la conjunctiv prezent, persoana I, singular și plural.",
      options: ["eu să scriu; noi să scriem", "eu să scriu; noi să scrie", "eu scriu; noi scriem", "eu să scriam; noi să scriem"],
      answer: 0,
      explanation: "Formele cerute sunt „eu să scriu” și „noi să scriem”."
    },
    {
      label: "Întrebarea 15",
      question: "Transformă propoziția la perfect compus: „Copiii se jucară în parc.”",
      options: ["Copiii s-au jucat în parc.", "Copiii se joacă în parc.", "Copiii se jucaseră în parc.", "Copiii se vor juca în parc."],
      answer: 0,
      explanation: "Perfectul compus al verbului pronominal este „s-au jucat”."
    },
    {
      label: "Întrebarea 16",
      question: "Alcătuiește două propoziții în care să folosești imperativul negativ, una la singular și una la plural.",
      options: ["Nu striga! / Nu strigați!", "Nu strigi! / Nu strigă!", "Nu strigați! / Nu strige!", "Nu ai strigat! / Nu ați strigat!"],
      answer: 0,
      explanation: "„Nu striga!” este la persoana a II-a singular, iar „Nu strigați!” este la persoana a II-a plural."
    },
    {
      label: "Întrebarea 17",
      question: "Conjugă verbul „a avea” la condițional-optativ prezent, persoana I, singular.",
      options: ["eu aș avea", "eu am avut", "eu aveam", "eu voi avea"],
      answer: 0,
      explanation: "Forma cerută este „eu aș avea”."
    },
    {
      label: "Întrebarea 18",
      question: "Completează: „Nu _______ (a fi) obraznic!”",
      options: ["fi", "fii", "fost", "ești"],
      answer: 0,
      explanation: "La imperativ negativ, persoana a II-a singular, forma corectă este „Nu fi obraznic!”."
    },
    {
      label: "Întrebarea 19",
      question: "Precizează persoana, numărul și timpul verbului „văzură”.",
      options: ["Persoana a III-a, plural, perfect simplu", "Persoana I, singular, perfect compus", "Persoana a II-a, plural, imperfect", "Persoana a III-a, singular, mai-mult-ca-perfect"],
      answer: 0,
      explanation: "„Văzură” este forma de perfect simplu a verbului „a vedea”, persoana a III-a plural."
    },
    {
      label: "Întrebarea 20",
      question: "Transformă propoziția folosind conjunctivul: „Eu citesc o carte.” Începe cu „Doresc să...”.",
      options: ["Doresc să citesc o carte.", "Doresc că citesc o carte.", "Doresc să citisem o carte.", "Doresc să citește o carte."],
      answer: 0,
      explanation: "„Să citesc” este conjunctiv prezent, persoana I singular."
    }
  ];

  const hintWheelQuestions = [
    {
        "label": "Întrebarea 1",
        "question": "Transformă propoziția „Maria a citit cartea și a scris rezumatul” la perfect simplu.",
        "options": [
            "Maria citi cartea și scrise rezumatul.",
            "Maria citește cartea și scrie rezumatul.",
            "Maria citise cartea și scrisese rezumatul.",
            "Maria va citi cartea și va scrie rezumatul."
        ],
        "answer": 0,
        "explanation": "La perfect simplu, formele sunt „citi” (a citi) și „scrise” (a scrie), persoana a III-a singular."
    },
    {
        "label": "Întrebarea 2",
        "question": "Conjugă verbul „a coborî” la perfect simplu, la toate persoanele.",
        "options": [
            "eu coborâi; tu coborâși; el coborî; noi coborârăm; voi coborârăți; ei coborâră",
            "eu coboram; tu coborai; el cobora; noi coboram; voi coborați; ei coborau",
            "eu am coborât; tu ai coborât; el a coborât; noi am coborât; voi ați coborât; ei au coborât",
            "eu coborî; tu coborî; el coborî; noi coborârăm; voi coborârăți; ei coborâră"
        ],
        "answer": 0,
        "explanation": "Acestea sunt formele verbului „a coborî” la indicativ, perfect simplu, pentru cele șase persoane."
    },
    {
        "label": "Întrebarea 3",
        "question": "Corectează enunțurile: „Nu fă tema acum!”, „Nu fii neatent!”, „Nu spuneți prostii!”",
        "options": [
            "Nu face tema acum! Nu fi neatent! Nu spuneți prostii!",
            "Nu fă tema acum! Nu fi neatent! Nu spuneți prostii!",
            "Nu face tema acum! Nu fii neatent! Nu spuneți prostii!",
            "Nu faci tema acum! Nu ești neatent! Nu spuneți prostii!"
        ],
        "answer": 0,
        "explanation": "Imperativul negativ, persoana a II-a singular: „nu face”, „nu fi”. Enunțul „Nu spuneți prostii!” este deja corect."
    },
    {
        "label": "Întrebarea 4",
        "question": "Analizează morfologic verbele din enunțul „Aș fi mers la concurs dacă m-aș fi pregătit mai bine.”",
        "options": [
            "Ambele sunt la condițional-optativ, timpul perfect, persoana I, singular.",
            "Ambele sunt la indicativ, mai-mult-ca-perfect, persoana I, singular.",
            "Ambele sunt la conjunctiv, timpul perfect, persoana a III-a, singular.",
            "Primul este la condițional-optativ prezent, iar al doilea la indicativ perfect compus."
        ],
        "answer": 0,
        "explanation": "„Aș fi mers” și „m-aș fi pregătit” sunt forme de condițional-optativ perfect, persoana I singular; al doilea verb este și reflexiv."
    },
    {
        "label": "Întrebarea 5",
        "question": "Transformă „Ei au văzut un film interesant” la perfect simplu și precizează modificările.",
        "options": [
            "Ei văzură un film interesant. Auxiliarul „au” dispare, iar participiul „văzut” devine „văzură”.",
            "Ei vedeau un film interesant. Participiul devine imperfect.",
            "Ei văzuseră un film interesant. Se formează mai-mult-ca-perfectul.",
            "Ei vor vedea un film interesant. Se folosește viitorul."
        ],
        "answer": 0,
        "explanation": "Forma de perfect simplu, persoana a III-a plural, este „văzură”; nu se mai folosește auxiliarul „au”."
    },
    {
        "label": "Întrebarea 6",
        "question": "Alcătuiește un enunț în care verbul „a veni” să fie la conjunctiv prezent, persoana a III-a plural.",
        "options": [
            "Este bine ca ei să vină la timp.",
            "Este bine ca ei au venit la timp.",
            "Este bine ca ei veneau la timp.",
            "Este bine ca ei vor veni la timp."
        ],
        "answer": 0,
        "explanation": "„Să vină” este conjunctiv prezent, persoana a III-a plural (formă identică la singular și plural în acest caz)."
    },
    {
        "label": "Întrebarea 7",
        "question": "Rescrie „Tu ai rezolvat exercițiul” la condițional-optativ, păstrând persoana și numărul.",
        "options": [
            "Tu ai rezolva exercițiul.",
            "Tu ai fi rezolvat exercițiul.",
            "Tu rezolvai exercițiul.",
            "Tu să rezolvi exercițiul."
        ],
        "answer": 0,
        "explanation": "„Ai rezolva” este condițional-optativ prezent, persoana a II-a singular."
    },
    {
        "label": "Întrebarea 8",
        "question": "Identifică modul și timpul formelor „să fi învățat” și „să fi obținut”.",
        "options": [
            "Conjunctiv, timpul perfect, pentru ambele forme.",
            "Conjunctiv, timpul prezent, pentru ambele forme.",
            "Condițional-optativ, timpul perfect, pentru ambele forme.",
            "Indicativ, mai-mult-ca-perfect, pentru ambele forme."
        ],
        "answer": 0,
        "explanation": "Structura „să fi” + participiu exprimă conjunctivul perfect."
    },
    {
        "label": "Întrebarea 9",
        "question": "Completează: „Dacă noi ______ (a ști) adevărul, ______ (a lua) o altă decizie.”",
        "options": [
            "am fi știut; am fi luat",
            "știam; luam",
            "vom ști; vom lua",
            "să știm; să luăm"
        ],
        "answer": 0,
        "explanation": "Pentru o condiție ireală în trecut se folosește condițional-optativul perfect: „am fi știut” și „am fi luat”."
    },
    {
        "label": "Întrebarea 10",
        "question": "Transformă porunca în imperativ negativ: „Spune adevărul și fii atent la explicații!”",
        "options": [
            "Nu spune adevărul și nu fi atent la explicații!",
            "Nu spui adevărul și nu ești atent la explicații!",
            "Nu spuneți adevărul și nu fiți atent la explicații!",
            "Nu spune adevărul și nu fii atent la explicații!"
        ],
        "answer": 0,
        "explanation": "La persoana a II-a singular, formele negative sunt „nu spune” și „nu fi”."
    },
    {
        "label": "Întrebarea 11",
        "question": "Care variantă conjugă corect verbul „a face” la conjunctiv prezent și condițional-optativ prezent, la toate persoanele?",
        "options": [
            "Conj.: eu să fac, tu să faci, el să facă, noi să facem, voi să faceți, ei să facă. Cond.: eu aș face, tu ai face, el ar face, noi am face, voi ați face, ei ar face.",
            "Conj.: eu să fac, tu să fac, el să fac, noi să fac, voi să fac, ei să fac. Cond.: eu aș face, tu aș face, el aș face, noi aș face, voi aș face, ei aș face.",
            "Conj.: eu fac, tu faci, el face, noi facem, voi faceți, ei fac. Cond.: eu am făcut, tu ai făcut, el a făcut, noi am făcut, voi ați făcut, ei au făcut.",
            "Conj.: eu să făceam, tu să făceai, el să făcea, noi să făceam, voi să făceați, ei să făceau. Cond.: eu voi face, tu vei face, el va face, noi vom face, voi veți face, ei vor face."
        ],
        "answer": 0,
        "explanation": "Prima serie este conjunctiv prezent, iar a doua este condițional-optativ prezent, cu formele auxiliare corespunzătoare persoanelor."
    },
    {
        "label": "Întrebarea 12",
        "question": "Precizează valoarea gramaticală și funcția verbului „aș pleca” în „Aș pleca imediat, dacă aș avea permisiunea.”",
        "options": [
            "Verb predicativ, condițional-optativ prezent, persoana I singular; funcția sintactică este predicat verbal.",
            "Verb copulativ, indicativ prezent, persoana a III-a singular; funcția este nume predicativ.",
            "Verb auxiliar singur, conjunctiv prezent; funcția este atribut.",
            "Verb impersonal, perfect compus; funcția este complement direct."
        ],
        "answer": 0,
        "explanation": "„Aș pleca” exprimă o acțiune ipotetică; este predicat verbal în propoziția principală."
    },
    {
        "label": "Întrebarea 13",
        "question": "Alege enunțul care folosește verbul „a scrie” la perfect compus, perfect simplu, conjunctiv prezent și condițional-optativ prezent.",
        "options": [
            "Ieri am scris tema, colegul scrise un mesaj, doresc să scriu și eu, iar mâine aș scrie o povestire.",
            "Ieri scriu tema, colegul scrie un mesaj, doresc să scriu și eu, iar mâine scriu o povestire.",
            "Ieri scrisesem tema, colegul scria un mesaj, doresc să scriam și eu, iar mâine voi scrie.",
            "Ieri voi fi scris tema, colegul să scrie un mesaj, doresc să scriu și eu, iar mâine scrisesem."
        ],
        "answer": 0,
        "explanation": "Formele sunt: „am scris” – perfect compus; „scrise” – perfect simplu; „să scriu” – conjunctiv prezent; „aș scrie” – condițional-optativ prezent."
    },
    {
        "label": "Întrebarea 14",
        "question": "Identifică și corectează formele greșite: „Eu mersei la școală, tu făcuși tema, iar ei veniră mai târziu.”",
        "options": [
            "Nu există greșeli: „mersei”, „făcuși” și „veniră” sunt forme corecte de perfect simplu.",
            "Corect este: „Eu mergeam la școală, tu faci tema, iar ei veneau mai târziu.”",
            "Corect este: „Eu mersei la școală, tu făcu tema, iar ei venise mai târziu.”",
            "Corect este: „Eu am mers la școală, tu făcuseși tema, iar ei venise mai târziu.”"
        ],
        "answer": 0,
        "explanation": "Toate cele trei forme sunt corecte: persoana I singular („mersei”), persoana a II-a singular („făcuși”) și persoana a III-a plural („veniră”)."
    },
    {
        "label": "Întrebarea 15",
        "question": "Transformă „Să citești lecția și să rezolvi exercițiile” într-o interdicție exprimată prin imperativ negativ.",
        "options": [
            "Nu citi lecția și nu rezolva exercițiile!",
            "Nu citești lecția și nu rezolvi exercițiile!",
            "Nu citiți lecția și nu rezolvați exercițiile!",
            "Să nu citești lecția și să nu rezolvi exercițiile!"
        ],
        "answer": 0,
        "explanation": "Imperativul negativ, persoana a II-a singular, este „nu citi” și „nu rezolva”."
    },
    {
        "label": "Întrebarea 16",
        "question": "Analizează verbele din „Dacă aș fi avut timp, aș fi participat la concurs.”",
        "options": [
            "„Aș fi avut” și „aș fi participat” sunt la condițional-optativ perfect, persoana I singular.",
            "Ambele sunt la indicativ perfect compus, persoana a III-a singular.",
            "Primul este la conjunctiv perfect, iar al doilea la condițional-optativ prezent.",
            "Ambele sunt la indicativ mai-mult-ca-perfect, persoana I plural."
        ],
        "answer": 0,
        "explanation": "Ambele forme exprimă condițional-optativul perfect și au subiectul „eu” subînțeles."
    },
    {
        "label": "Întrebarea 17",
        "question": "Completează: „Profesorul ne-a cerut să ______ (a fi) atenți și să nu ______ (a vorbi) în timpul explicațiilor.”",
        "options": [
            "fim; vorbim",
            "fie; vorbească",
            "fost; vorbit",
            "suntem; vorbim"
        ],
        "answer": 0,
        "explanation": "Formele cerute sunt „să fim” și „să nu vorbim”, conjunctiv prezent, persoana I plural."
    },
    {
        "label": "Întrebarea 18",
        "question": "Alege propoziția care folosește simultan un verb la perfect compus, unul la perfect simplu și unul la condițional-optativ.",
        "options": [
            "Am plecat devreme, colegul merse la birou, iar eu aș rămâne acasă.",
            "Plec devreme, colegul merge la birou, iar eu rămân acasă.",
            "Plecasem devreme, colegul mergea la birou, iar eu rămăsesem acasă.",
            "Voi pleca devreme, colegul va merge la birou, iar eu voi rămâne acasă."
        ],
        "answer": 0,
        "explanation": "„Am plecat” este perfect compus, „merse” este perfect simplu, iar „aș rămâne” este condițional-optativ prezent."
    },
    {
        "label": "Întrebarea 19",
        "question": "Care explicație diferențiază corect formele „am cântat”, „cântai”, „aș cânta”, „să cânt”?",
        "options": [
            "„Am cântat” – perfect compus, pers. I sg.; „cântai” poate fi perfect simplu, pers. I sg., sau imperfect, pers. a II-a sg., după context; „aș cânta” – condițional-optativ prezent; „să cânt” – conjunctiv prezent.",
            "Toate patru sunt forme de indicativ prezent, persoana I singular.",
            "„Am cântat” este perfect simplu; „cântai” este viitor; „aș cânta” este conjunctiv; „să cânt” este condițional-optativ.",
            "„Cântai” poate fi doar perfect simplu, persoana a II-a singular, iar celelalte forme sunt toate la trecut."
        ],
        "answer": 0,
        "explanation": "Forma „cântai” este omonimă: poate fi perfect simplu, persoana I singular („eu cântai”), sau imperfect, persoana a II-a singular („tu cântai”). Contextul stabilește analiza."
    }
];

  let wheelQuestionIndex = 0;
  let wheelDisplayedCorrectIndex = 0;
  let wheelSpinTimer = null;
  let activeWheelType = "mistake";
  const progressStoragePrefix = "worksheet-mate-in-one-progress-v2-";
  let puzzles = [];
  let currentDifficulty = null;
  const solvedByDifficulty = { easy: new Set(), hard: new Set() };
  let solvedIds = new Set();

  const pieceGlyphs = {
    wk: "♔", wq: "♕", wr: "♖", wb: "♗", wn: "♘", wp: "♙",
    bk: "♚", bq: "♛", br: "♜", bb: "♝", bn: "♞", bp: "♟"
  };
  const files = "abcdefgh";
  const $ = (id) => document.getElementById(id);

  let puzzleIndex = 0;
  let game = null;
  let selectedSquare = null;
  let legalTargets = [];
  let lastMove = null;
  let playerStage = 0;
  let solved = false;
  let botThinking = false;
  let pendingPromotion = null;

  function moveToUci(move) {
    return move.from + move.to + (move.promotion || "");
  }

  function playUci(position, uci) {
    return position.move({
      from: uci.slice(0, 2),
      to: uci.slice(2, 4),
      ...(uci.length > 4 ? { promotion: uci[4] } : {})
    });
  }

  // Check every supplied solution before the app starts. Mate-in-two positions
  // must give check, have exactly one legal black reply, and then end in mate.
  function validatePuzzle(puzzle) {
    try {
      const test = new Chess(puzzle.fen);
      if (puzzle.mate === 1) {
        const move = playUci(test, puzzle.line[0]);
        return Boolean(move && test.in_checkmate());
      }
      if (puzzle.mate === 2) {
        const first = playUci(test, puzzle.line[0]);
        if (!first || !test.in_check()) return false;
        const replies = test.moves({ verbose: true });
        if (replies.length !== 1 || moveToUci(replies[0]) !== puzzle.line[1]) return false;
        if (!playUci(test, puzzle.line[1])) return false;
        const finalMove = playUci(test, puzzle.line[2]);
        return Boolean(finalMove && test.in_checkmate());
      }
      return false;
    } catch (error) {
      console.error(`Puzzle ${puzzle.id} could not be validated.`, error);
      return false;
    }
  }

  function showSetupError(invalidPuzzles) {
    $("puzzle-title").textContent = "Puzzle setup error";
    $("puzzle-description").textContent = "One or more puzzle solutions did not pass the chess-rules check. Please review the puzzle data in app.js.";
    $("feedback-title").textContent = "Puzzle data needs attention";
    $("feedback-text").textContent = `Check puzzle number(s): ${invalidPuzzles.join(", ")}.`;
    $("next-button").disabled = true;
    $("hint-button").disabled = true;
    $("restart-button").disabled = true;
  }

  function setFeedback(title, text) {
    $("feedback-title").textContent = title;
    $("feedback-text").textContent = text;
  }

  function updateProgress() {
    const count = solvedIds.size;
    $("progress-copy").textContent = `${count} / ${puzzles.length} solved`;
    $("progress-fill").style.width = `${(count / puzzles.length) * 100}%`;
  }

  function saveProgress() {
    if (!currentDifficulty || !game || !puzzles.length) return;
    const snapshot = {
      puzzleIndex,
      puzzleId: puzzles[puzzleIndex]?.id ?? null,
      solvedIds: Array.from(solvedIds),
      gameFen: game.fen(),
      playerStage,
      solved,
      lastMove
    };
    try {
      localStorage.setItem(progressStoragePrefix + currentDifficulty, JSON.stringify(snapshot));
    } catch (error) {
      console.warn("Progress could not be saved in this browser.", error);
    }
  }

  function readProgress(difficulty) {
    try {
      const raw = localStorage.getItem(progressStoragePrefix + difficulty);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      console.warn("Saved progress could not be read.", error);
      return null;
    }
  }

  function restoreProgress(saved) {
    if (!saved || saved.puzzleId !== puzzles[puzzleIndex]?.id || typeof saved.gameFen !== "string") return false;
    try {
      const restoredGame = new Chess(saved.gameFen);
      game = restoredGame;
      playerStage = Number(saved.playerStage) === 1 ? 1 : 0;
      solved = Boolean(saved.solved);
      lastMove = saved.lastMove && typeof saved.lastMove.from === "string" && typeof saved.lastMove.to === "string"
        ? saved.lastMove
        : null;
      selectedSquare = null;
      legalTargets = [];
      botThinking = false;
      pendingPromotion = null;
      $("turn-text").textContent = solved
        ? "Checkmate!"
        : (game.turn() === "w" ? "White" : "Black") + " to move";
      $("next-button").disabled = !solved || puzzleIndex >= puzzles.length - 1;
      $("hint-button").disabled = solved;
      $("promotion-picker").hidden = true;
      $("result-overlay").hidden = true;
      $("wheel-overlay").hidden = true;
      setFeedback(solved ? "Puzzle completed" : "Progress restored",
        solved ? "You already solved this puzzle. Continue to the next one or restart it."
          : "Your previous position has been restored. Continue from where you left off.");
      updateProgress();
      renderBoard();
      return true;
    } catch (error) {
      console.warn("Saved chess position was invalid; starting this puzzle again.", error);
      return false;
    }
  }

  function loadPuzzle(index, shouldSave = true) {
    puzzleIndex = index;
    const puzzle = puzzles[puzzleIndex];
    game = new Chess(puzzle.fen);
    selectedSquare = null;
    legalTargets = [];
    lastMove = null;
    playerStage = 0;
    solved = false;
    botThinking = false;
    pendingPromotion = null;

    $("level-label").textContent = puzzle.level;
    $("puzzle-counter").textContent = `PUZZLE ${puzzleIndex + 1} / ${puzzles.length}`;
    $("puzzle-title").textContent = puzzle.title;
    $("mate-badge").textContent = `MATE ${puzzle.mate}`;
    $("puzzle-description").textContent = puzzle.description;
    $("turn-text").textContent = (game.turn() === "w" ? "White" : "Black") + " to move";
    setFeedback("Ready when you are", "Select one of your pieces. Its legal destinations will be highlighted.");
    $("next-button").disabled = true;
    $("hint-button").disabled = false;
    $("promotion-picker").hidden = true;
    $("result-overlay").hidden = true;
    $("wheel-overlay").hidden = true;
    if (wheelSpinTimer) window.clearTimeout(wheelSpinTimer);
    updateProgress();
    renderBoard();
    if (shouldSave) saveProgress();
  }

  function squareName(row, col) {
    return files[col] + String(8 - row);
  }

  function renderBoard() {
    const boardEl = $("chess-board");
    boardEl.innerHTML = "";
    const board = game.board();

    // Row 0 is rank 8 and row 7 is rank 1: White is always at the bottom.
    board.forEach((row, rowIndex) => {
      row.forEach((piece, colIndex) => {
        const name = squareName(rowIndex, colIndex);
        const square = document.createElement("button");
        const lightSquare = (rowIndex + colIndex) % 2 === 0;
        square.type = "button";
        square.className = `square ${lightSquare ? "light" : "dark"}`;
        square.dataset.square = name;
        square.setAttribute("aria-label", `${name}${piece ? `, ${piece.color === "w" ? "white" : "black"} ${piece.type}` : ", empty"}`);
        square.disabled = solved || botThinking;

        if (selectedSquare === name) square.classList.add("selected");
        if (lastMove && (lastMove.from === name || lastMove.to === name)) square.classList.add("last-move");
        if (legalTargets.includes(name)) {
          square.classList.add("legal-target");
          if (piece) square.classList.add("legal-capture");
        }

        if (piece) {
          const span = document.createElement("span");
          span.className = `piece ${piece.color === "w" ? "white" : "black"}`;
          span.textContent = pieceGlyphs[piece.color + piece.type];
          square.appendChild(span);
        }

        if (colIndex === 0) {
          const rank = document.createElement("span");
          rank.className = "coordinate rank";
          rank.textContent = String(8 - rowIndex);
          square.appendChild(rank);
        }
        if (rowIndex === 7) {
          const file = document.createElement("span");
          file.className = "coordinate file";
          file.textContent = files[colIndex];
          square.appendChild(file);
        }

        square.addEventListener("click", () => onSquareClick(name));
        boardEl.appendChild(square);
      });
    });
  }

  function onSquareClick(name) {
    if (solved || botThinking || pendingPromotion) return;

    const piece = game.get(name);
    if (selectedSquare && legalTargets.includes(name)) {
      const candidates = game.moves({ square: selectedSquare, verbose: true }).filter((move) => move.to === name);
      if (candidates.some((move) => move.flags.includes("p"))) {
        pendingPromotion = { from: selectedSquare, to: name };
        $("promotion-picker").hidden = false;
        setFeedback("Choose a promotion", "Select the piece you want your pawn to become.");
        return;
      }
      tryPlayerMove({ from: selectedSquare, to: name });
      return;
    }

    if (piece && piece.color === game.turn()) {
      selectedSquare = name;
      legalTargets = game.moves({ square: name, verbose: true }).map((move) => move.to);
      setFeedback(legalTargets.length ? "Piece selected" : "No legal moves", legalTargets.length
        ? "Choose one of the highlighted destination squares."
        : "This piece has no legal moves in the current position.");
      renderBoard();
      return;
    }

    selectedSquare = null;
    legalTargets = [];
    setFeedback("That move is not legal", "Choose one of your pieces, then move it to a highlighted square.");
    renderBoard();
  }

  function renderWheelLabels(questionSet) {
    const wheelLabels = $("wheel-labels");
    const wheel = $("question-wheel");
    wheelLabels.innerHTML = "";
    const colors = ["#e5b95d", "#3d6471", "#d48b54", "#38546b", "#527b6b"];
    const slice = 360 / questionSet.length;
    const stops = questionSet.map((_, index) => {
      const start = index * slice;
      const finish = (index + 1) * slice;
      return `${colors[index % colors.length]} ${start}deg ${finish}deg`;
    });
    wheel.style.background = `conic-gradient(from 0deg, ${stops.join(", ")})`;
    questionSet.forEach((question, index) => {
      const label = document.createElement("span");
      label.className = "wheel-label";
      label.textContent = String(index + 1);
      label.style.setProperty("--angle", `${(index + 0.5) * slice}deg`);
      wheelLabels.appendChild(label);
    });
    wheel.setAttribute("aria-label", `Roată cu ${questionSet.length} de întrebări de gramatică română`);
  }

  function getActiveQuestionSet() {
    return activeWheelType === "hint" ? hintWheelQuestions : wheelQuestions;
  }

  function showQuestionWheel(type = "mistake") {
    if (wheelSpinTimer) window.clearTimeout(wheelSpinTimer);
    activeWheelType = type;
    const isHint = type === "hint";
    const questions = getActiveQuestionSet();
    renderWheelLabels(questions);
    $("result-overlay").hidden = true;
    $("wheel-overlay").hidden = false;
    $("wheel-question-panel").hidden = true;
    $("wheel-question").textContent = "";
    $("wheel-answers").innerHTML = "";
    $("wheel-answer-feedback").textContent = "";
    $("wheel-answer-feedback").className = "wheel-answer-feedback";
    $("wheel-continue-button").hidden = true;
    $("spin-wheel-button").hidden = false;
    $("spin-wheel-button").disabled = false;
    $("spin-wheel-button").textContent = "🎡 Învârte roata";
    $("wheel-title").textContent = isHint ? "Roata de gramatică — nivel avansat" : "Învârte roata întrebărilor!";
    $("wheel-kicker").textContent = isHint ? "HINT GRAMMAR CHALLENGE" : "BONUS GRAMMAR ROUND";
    $("wheel-instructions").textContent = isHint
      ? "Ai cerut un indiciu. Învârte roata și răspunde la o întrebare de gramatică avansată pentru a primi indiciul."
      : "Mutarea este legală, dar nu este soluția puzzle-ului. Învârte roata pentru o întrebare de gramatică!";
    const wheel = $("question-wheel");
    wheel.style.transition = "none";
    wheel.style.transform = "rotate(0deg)";
    void wheel.offsetWidth;
    $("spin-wheel-button").focus();
  }

  function spinQuestionWheel() {
    const spinButton = $("spin-wheel-button");
    if (spinButton.disabled || $("wheel-overlay").hidden) return;
    const questionSet = getActiveQuestionSet();
    wheelQuestionIndex = Math.floor(Math.random() * questionSet.length);
    const segmentCenter = (wheelQuestionIndex + 0.5) * (360 / questionSet.length);
    const finalOffset = (360 - segmentCenter + 360) % 360;
    const rotation = 360 * 6 + finalOffset;
    const wheel = $("question-wheel");

    spinButton.disabled = true;
    spinButton.textContent = "Spinning…";
    $("wheel-instructions").textContent = "Roata se învârte…";
    wheel.style.transition = "none";
    wheel.style.transform = "rotate(0deg)";
    void wheel.offsetWidth;
    wheel.style.transition = "transform 3.8s cubic-bezier(0.12, 0.82, 0.11, 1)";
    wheel.style.transform = `rotate(${rotation}deg)`;

    wheelSpinTimer = window.setTimeout(() => {
      wheelSpinTimer = null;
      revealWheelQuestion();
    }, 3950);
  }

  function revealWheelQuestion() {
    const questionSet = getActiveQuestionSet();
    const question = questionSet[wheelQuestionIndex];
    $("wheel-instructions").textContent = `Roata s-a oprit la întrebarea ${wheelQuestionIndex + 1} din ${questionSet.length}. Răspunde pentru a reveni la puzzle.`;
    $("wheel-question").textContent = question.question;
    $("wheel-question-panel").hidden = false;
    $("wheel-answers").innerHTML = "";

    // Shuffle the displayed choices while keeping track of the correct answer's
    // new position. The source question and its answer index remain unchanged.
    const shuffledOptions = question.options.map((option, originalIndex) => ({
      text: option,
      isCorrect: originalIndex === question.answer
    }));
    for (let i = shuffledOptions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
    }
    wheelDisplayedCorrectIndex = shuffledOptions.findIndex((option) => option.isCorrect);

    shuffledOptions.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "wheel-answer-option";
      button.textContent = option.text;
      button.addEventListener("click", () => answerWheelQuestion(index));
      $("wheel-answers").appendChild(button);
    });
    $("wheel-question").scrollIntoView?.({ block: "nearest", behavior: "smooth" });
  }

  function answerWheelQuestion(selectedIndex) {
    const question = getActiveQuestionSet()[wheelQuestionIndex];
    const buttons = Array.from($("wheel-answers").querySelectorAll("button"));
    buttons.forEach((button, index) => {
      button.disabled = true;
      if (index === wheelDisplayedCorrectIndex) button.classList.add("correct-answer");
      else if (index === selectedIndex) button.classList.add("wrong-answer");
    });
    if (selectedIndex === wheelDisplayedCorrectIndex) {
      $("wheel-answer-feedback").textContent = `Corect! ${question.explanation}`;
      $("wheel-answer-feedback").className = "wheel-answer-feedback is-correct";
    } else {
      $("wheel-answer-feedback").textContent = `Nu chiar. Răspunsul corect este: ${question.options[question.answer]}. ${question.explanation}`;
      $("wheel-answer-feedback").className = "wheel-answer-feedback is-wrong";
    }
    $("wheel-continue-button").hidden = false;
    $("wheel-continue-button").focus();
  }

  function returnToPuzzle() {
    $("wheel-overlay").hidden = true;
    if (activeWheelType === "hint") {
      const puzzle = puzzles[puzzleIndex];
      setFeedback("Hint", puzzle.hint);
      saveProgress();
    } else {
      loadPuzzle(puzzleIndex);
    }
    activeWheelType = "mistake";
  }

  function showResult(correct, description, finalPuzzle = false) {
    $("result-symbol").textContent = correct ? "♛" : "✕";
    $("result-kicker").textContent = correct ? "PUZZLE SOLVED" : "TRY AGAIN";
    $("result-title").textContent = correct ? "Correct! Checkmate!" : "Not quite!";
    $("result-description").textContent = description;
    $("result-button").textContent = correct
      ? (finalPuzzle ? "Finish" : "Next puzzle →")
      : "Try again";
    $("result-button").onclick = () => {
      $("result-overlay").hidden = true;
      if (correct) {
        if (finalPuzzle) {
          setFeedback("All puzzles completed!", `You solved all ${puzzles.length} puzzles. You can restart any puzzle or play through them again.`);
          $("next-button").disabled = true;
        } else {
          loadPuzzle(puzzleIndex + 1);
        }
      } else {
        loadPuzzle(puzzleIndex);
      }
    };
    $("result-overlay").hidden = false;
    $("result-button").focus();
  }

  function finishPuzzle() {
    solved = true;
    solvedIds.add(puzzles[puzzleIndex].id);
    updateProgress();
    $("turn-text").textContent = "Checkmate!";
    $("next-button").disabled = puzzleIndex >= puzzles.length - 1;
    renderBoard();
    setFeedback("Brilliant — checkmate", `You solved mate in ${puzzles[puzzleIndex].mate}.`);
    saveProgress();
    showResult(true, `You found the complete mate-in-${puzzles[puzzleIndex].mate} sequence. Excellent work!`, puzzleIndex === puzzles.length - 1);
  }

  function playForcedReply() {
    const puzzle = puzzles[puzzleIndex];
    const replies = game.moves({ verbose: true });
    const expectedReply = puzzle.line[1];
    if (replies.length !== 1 || moveToUci(replies[0]) !== expectedReply) {
      setFeedback("Puzzle validation issue", "The position did not produce the expected forced reply. Restart this puzzle.");
      botThinking = false;
      renderBoard();
      return;
    }

    botThinking = true;
    selectedSquare = null;
    legalTargets = [];
    $("turn-text").textContent = "Black is forced to move…";
    setFeedback("Forced reply", "Black has only one legal move. The move will be played automatically.");
    renderBoard();

    window.setTimeout(() => {
      const reply = playUci(game, expectedReply);
      botThinking = false;
      if (!reply) {
        setFeedback("Puzzle error", "The forced reply could not be played. Restart this puzzle.");
        renderBoard();
        return;
      }
      lastMove = { from: reply.from, to: reply.to };
      playerStage = 1;
      $("turn-text").textContent = "White to move — find the final mate";
      setFeedback("Now finish the combination", "Black has replied. Find the checkmate with your second move.");
      renderBoard();
      saveProgress();
    }, 650);
  }

  function tryPlayerMove(moveInput) {
    const puzzle = puzzles[puzzleIndex];
    const expectedMove = puzzle.line[playerStage === 0 ? 0 : 2];
    const candidateGameMove = game.moves({ verbose: true }).find((move) =>
      move.from === moveInput.from && move.to === moveInput.to &&
      (!moveInput.promotion || move.promotion === moveInput.promotion)
    );
    if (!candidateGameMove) {
      setFeedback("Illegal move", "That move is not allowed by the chess rules. Choose a highlighted destination.");
      return;
    }

    const played = game.move(moveInput);
    if (!played) {
      setFeedback("Illegal move", "That move is not allowed by the chess rules. Choose a highlighted destination.");
      return;
    }
    lastMove = { from: played.from, to: played.to };
    selectedSquare = null;
    legalTargets = [];
    pendingPromotion = null;
    $("promotion-picker").hidden = true;

    const correctMove = moveToUci(played) === expectedMove;
    if (!correctMove) {
      renderBoard();
      showQuestionWheel();
      return;
    }

    if (puzzle.mate === 1) {
      renderBoard();
      if (game.in_checkmate()) {
        finishPuzzle();
      } else {
        showQuestionWheel();
      }
      return;
    }

    if (playerStage === 0) {
      renderBoard();
      if (!game.in_check()) {
        showQuestionWheel();
        return;
      }
      saveProgress();
      playForcedReply();
      return;
    }

    renderBoard();
    if (game.in_checkmate()) finishPuzzle();
    else showQuestionWheel();
  }

  function choosePromotion(piece) {
    if (!pendingPromotion) return;
    tryPlayerMove({ ...pendingPromotion, promotion: piece });
  }

  function showHint() {
    if (solved || !puzzles[puzzleIndex]) return;
    showQuestionWheel("hint");
  }

  function startDifficulty(difficulty) {
    if (typeof Chess !== "function") {
      $("startup-message").hidden = false;
      $("startup-message").textContent = "The chess rules library could not be loaded. Check your internet connection and refresh the page.";
      return;
    }

    currentDifficulty = difficulty;
    puzzles = difficulty === "easy" ? easyPuzzles : hardPuzzles;
    const saved = readProgress(difficulty);
    const allowedIds = new Set(puzzles.map((puzzle) => puzzle.id));
    const storedSolvedIds = Array.isArray(saved?.solvedIds) ? saved.solvedIds.filter((id) => allowedIds.has(id)) : [];
    solvedByDifficulty[difficulty] = new Set(storedSolvedIds);
    solvedIds = solvedByDifficulty[difficulty];
    const invalid = puzzles.filter((puzzle) => !validatePuzzle(puzzle)).map((puzzle) => puzzle.id);
    if (invalid.length) {
      console.error("Invalid puzzle solution(s):", invalid);
      $("difficulty-screen").hidden = true;
      $("game-screen").hidden = false;
      showSetupError(invalid);
      return;
    }

    $("difficulty-screen").hidden = true;
    $("game-screen").hidden = false;
    $("mode-label").textContent = difficulty === "easy" ? "EASY MODE" : "HARD MODE";
    $("footer-note").textContent = `${puzzles.length} ${difficulty === "easy" ? "easy worksheet" : "hard program"} puzzles · Progress saved separately in this browser · White is always at the bottom`;
    const requestedIndex = Number.isInteger(saved?.puzzleIndex) ? saved.puzzleIndex : 0;
    puzzleIndex = Math.max(0, Math.min(requestedIndex, puzzles.length - 1));
    loadPuzzle(puzzleIndex, false);
    if (!restoreProgress(saved)) saveProgress();
  }

  function initialize() {
    const wheelLabels = $("wheel-labels");
    if (wheelLabels) {
      wheelQuestions.forEach((question, index) => {
        const label = document.createElement("span");
        label.className = "wheel-label";
        label.textContent = String(index + 1);
        label.style.setProperty("--angle", `${(index + 0.5) * (360 / wheelQuestions.length)}deg`);
        wheelLabels.appendChild(label);
      });
    }

    if (typeof Chess !== "function") {
      $("difficulty-screen").hidden = false;
      $("startup-message").hidden = false;
      $("startup-message").textContent = "The chess rules library needs an internet connection to load. Connect and refresh the page.";
    }

    $("easy-mode-button").addEventListener("click", () => startDifficulty("easy"));
    $("hard-mode-button").addEventListener("click", () => startDifficulty("hard"));
    $("change-difficulty-button").addEventListener("click", () => {
      saveProgress();
      $("result-overlay").hidden = true;
      $("wheel-overlay").hidden = true;
      $("game-screen").hidden = true;
      $("difficulty-screen").hidden = false;
    });
    $("restart-button").addEventListener("click", () => loadPuzzle(puzzleIndex));
    $("next-button").addEventListener("click", () => {
      if (solved && puzzleIndex < puzzles.length - 1) loadPuzzle(puzzleIndex + 1);
    });
    $("hint-button").addEventListener("click", showHint);
    $("spin-wheel-button").addEventListener("click", spinQuestionWheel);
    $("wheel-continue-button").addEventListener("click", returnToPuzzle);
    document.querySelectorAll("[data-promotion]").forEach((button) => {
      button.addEventListener("click", () => choosePromotion(button.dataset.promotion));
    });
    window.addEventListener("pagehide", saveProgress);
  }

  initialize();
})();
