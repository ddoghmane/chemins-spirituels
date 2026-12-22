
const path = require("node:path");

// Charger explicitement le .env situé dans backend-nodejs/
require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const QuizQuestion = require("../models/QuizQuestion");

const questions = [
  // =========================
  // DÉBUTANT — 10 QUESTIONS
  // =========================
  {
    question: "Quel est le nom de la première sourate du Coran ?",
    options: ["Al-Baqara", "Al-Fatiha", "Al-Ikhlas", "An-Nas"],
    correctAnswer: 1,
    explanation: "Al-Fatiha est la sourate qui ouvre le Coran.",
    reference: "Coran, sourate 1, versets 1 à 7.",
    category: "Coran",
    difficulty: "debutant",
  },
  {
    question: "Quel prophète est présenté comme le dernier des prophètes ?",
    options: ["Moussa", "Issa", "Ibrahim", "Muhammad"],
    correctAnswer: 3,
    explanation: "Le Coran qualifie Muhammad de sceau des prophètes.",
    reference: "Coran, sourate 33, verset 40.",
    category: "Prophètes",
    difficulty: "debutant",
  },
  {
    question: "Quelle est la mère de Jésus (Issa) selon le Coran ?",
    options: ["Assiya", "Hawa", "Maryam", "Hajar"],
    correctAnswer: 2,
    explanation: "Maryam est la mère de Jésus dans le récit coranique.",
    reference: "Coran, sourate 3, versets 45 à 47 ; sourate 19.",
    category: "Prophètes",
    difficulty: "debutant",
  },
  {
    question: "Quel prophète a construit l'arche avant le déluge ?",
    options: ["Nuh", "Yusuf", "Harun", "Yahya"],
    correctAnswer: 0,
    explanation: "Nuh a construit l'arche sur ordre de Dieu.",
    reference: "Coran, sourate 11, versets 36 à 44.",
    category: "Prophètes",
    difficulty: "debutant",
  },
  {
    question: "Combien de Noms divins sont traditionnellement connus sous le nom des 99 Noms d'Allah ?",
    options: ["77", "88", "99", "100"],
    correctAnswer: 2,
    explanation: "La tradition musulmane désigne les 99 Noms d'Allah.",
    reference: "Sahih al-Bukhari, hadith 2736 ; Sahih Muslim, hadith 2677.",
    category: "Noms d'Allah",
    difficulty: "debutant",
  },
  {
    question: "Quel est le livre révélé au prophète Moussa selon le Coran ?",
    options: ["L'Évangile", "La Torah", "Les Psaumes", "Le Coran"],
    correctAnswer: 1,
    explanation: "La Torah a été révélée à Moussa.",
    reference: "Coran, sourate 5, verset 44.",
    category: "Prophètes",
    difficulty: "debutant",
  },
  {
    question: "Quelle sourate est appelée Al-Ikhlas ?",
    options: ["La sincérité pure", "La lumière", "L'aube", "L'ouverture"],
    correctAnswer: 0,
    explanation: "Al-Ikhlas exprime l'unicité absolue de Dieu.",
    reference: "Coran, sourate 112, versets 1 à 4.",
    category: "Coran",
    difficulty: "debutant",
  },
  {
    question: "Quel prophète a été avalé par un grand poisson ?",
    options: ["Ayyub", "Yunus", "Idris", "Dawud"],
    correctAnswer: 1,
    explanation: "Yunus est associé à l'épisode du poisson.",
    reference: "Coran, sourate 21, versets 87 à 88.",
    category: "Prophètes",
    difficulty: "debutant",
  },
  {
    question: "Comment appelle-t-on la prière obligatoire quotidienne en islam ?",
    options: ["Zakat", "Hajj", "Salat", "Sawm"],
    correctAnswer: 2,
    explanation: "La Salat désigne la prière rituelle.",
    reference: "Coran, sourate 2, verset 43.",
    category: "Connaissances religieuses",
    difficulty: "debutant",
  },
  {
    question: "Quel ange est traditionnellement associé à la transmission de la révélation ?",
    options: ["Mikail", "Israfil", "Jibril", "Malik"],
    correctAnswer: 2,
    explanation: "Jibril est l'ange associé à la transmission de la révélation aux prophètes.",
    reference: "Coran, sourate 2, versets 97 à 98.",
    category: "Connaissances religieuses",
    difficulty: "debutant",
  },

  // ==============================
  // INTERMÉDIAIRE — 10 QUESTIONS
  // ==============================
  {
    question: "Quel prophète a reçu les Psaumes (Zabur) ?",
    options: ["Dawud", "Sulayman", "Ibrahim", "Moussa"],
    correctAnswer: 0,
    explanation: "Le Zabur a été donné à Dawud.",
    reference: "Coran, sourate 4, verset 163 ; sourate 17, verset 55.",
    category: "Prophètes",
    difficulty: "intermediaire",
  },
  {
    question: "Quel prophète pouvait comprendre le langage des oiseaux ?",
    options: ["Yusuf", "Sulayman", "Nuh", "Zakariya"],
    correctAnswer: 1,
    explanation: "Le Coran rapporte que Sulayman a reçu la compréhension du langage des oiseaux.",
    reference: "Coran, sourate 27, verset 16.",
    category: "Prophètes",
    difficulty: "intermediaire",
  },
  {
    question: "Quel prophète a interprété le rêve du roi d'Égypte ?",
    options: ["Moussa", "Yusuf", "Ibrahim", "Harun"],
    correctAnswer: 1,
    explanation: "Yusuf a interprété le rêve du roi concernant les années d'abondance et de famine.",
    reference: "Coran, sourate 12, versets 43 à 49.",
    category: "Prophètes",
    difficulty: "intermediaire",
  },
  {
    question: "Quel prophète a été éprouvé par une grave maladie avant sa guérison ?",
    options: ["Ayyub", "Yunus", "Lut", "Ilyas"],
    correctAnswer: 0,
    explanation: "Ayyub a invoqué Dieu durant son épreuve et a reçu Sa guérison.",
    reference: "Coran, sourate 21, versets 83 à 84.",
    category: "Prophètes",
    difficulty: "intermediaire",
  },
  {
    question: "Quel est le nom de la sourate qui raconte principalement l'histoire de Yusuf ?",
    options: ["Maryam", "Yusuf", "Ibrahim", "Al-Qasas"],
    correctAnswer: 1,
    explanation: "La sourate 12 porte le nom de Yusuf et raconte son histoire.",
    reference: "Coran, sourate 12.",
    category: "Coran",
    difficulty: "intermediaire",
  },
  {
    question: "Quel prophète a affronté Pharaon avec son frère Harun ?",
    options: ["Ibrahim", "Moussa", "Dawud", "Yahya"],
    correctAnswer: 1,
    explanation: "Moussa a été envoyé à Pharaon et Harun l'a accompagné.",
    reference: "Coran, sourate 20, versets 42 à 48.",
    category: "Prophètes",
    difficulty: "intermediaire",
  },
  {
    question: "Quel Nom d'Allah signifie Le Tout Miséricordieux ?",
    options: ["Al-Malik", "Ar-Rahman", "Al-Aziz", "Al-Hakim"],
    correctAnswer: 1,
    explanation: "Ar-Rahman signifie Le Tout Miséricordieux.",
    reference: "Coran, sourate 1, verset 1.",
    category: "Noms d'Allah",
    difficulty: "intermediaire",
  },
  {
    question: "Quel prophète a reçu le titre de Khalilullah, l'ami intime de Dieu ?",
    options: ["Ibrahim", "Moussa", "Issa", "Nuh"],
    correctAnswer: 0,
    explanation: "Ibrahim est désigné comme ami intime de Dieu.",
    reference: "Coran, sourate 4, verset 125.",
    category: "Prophètes",
    difficulty: "intermediaire",
  },
  {
    question: "Dans quelle sourate trouve-t-on le récit des Gens de la Caverne ?",
    options: ["Al-Kahf", "Al-Mulk", "Al-Fajr", "Al-Ma'un"],
    correctAnswer: 0,
    explanation: "Le récit des Gens de la Caverne se trouve dans Al-Kahf.",
    reference: "Coran, sourate 18, versets 9 à 26.",
    category: "Coran",
    difficulty: "intermediaire",
  },
  {
    question: "Quel prophète a reçu l'Évangile (Injil) selon le Coran ?",
    options: ["Moussa", "Muhammad", "Issa", "Dawud"],
    correctAnswer: 2,
    explanation: "Le Coran indique que l'Évangile a été donné à Issa.",
    reference: "Coran, sourate 5, verset 46.",
    category: "Prophètes",
    difficulty: "intermediaire",
  },

  // =========================
  // CONFIRMÉ — 10 QUESTIONS
  // =========================
  {
    question: "Quel prophète a invoqué Dieu en disant qu'il était atteint par le malheur et que Dieu est le plus Miséricordieux ?",
    options: ["Ayyub", "Yunus", "Zakariya", "Ibrahim"],
    correctAnswer: 0,
    explanation: "Cette invocation est rapportée dans le récit d'Ayyub.",
    reference: "Coran, sourate 21, verset 83.",
    category: "Invocations",
    difficulty: "confirme",
  },
  {
    question: "Quelle invocation Yunus a-t-il prononcée dans les ténèbres ?",
    options: [
      "Rabbi zidni ilma",
      "La ilaha illa anta subhanaka inni kuntu minaz-zalimin",
      "Rabbana atina fid-dunya hasanah",
      "Hasbiyallahu la ilaha illa huwa",
    ],
    correctAnswer: 1,
    explanation: "Yunus a reconnu l'unicité de Dieu et sa propre injustice.",
    reference: "Coran, sourate 21, verset 87.",
    category: "Invocations",
    difficulty: "confirme",
  },
  {
    question: "Dans quelle sourate trouve-t-on le verset du Trône (Ayat al-Kursi) ?",
    options: ["Al-Imran", "Al-Baqara", "An-Nisa", "Al-Ma'ida"],
    correctAnswer: 1,
    explanation: "Ayat al-Kursi est le verset 255 de la sourate Al-Baqara.",
    reference: "Coran, sourate 2, verset 255.",
    category: "Coran",
    difficulty: "confirme",
  },
  {
    question: "Quel prophète a demandé à Dieu de lui montrer comment Il redonne vie aux morts ?",
    options: ["Moussa", "Ibrahim", "Issa", "Dawud"],
    correctAnswer: 1,
    explanation: "Ibrahim a posé cette question afin que son cœur soit apaisé.",
    reference: "Coran, sourate 2, verset 260.",
    category: "Prophètes",
    difficulty: "confirme",
  },
  {
    question: "Quel prophète a reçu la mission de transmettre le message aux habitants de Madyan ?",
    options: ["Shu'ayb", "Hud", "Salih", "Lut"],
    correctAnswer: 0,
    explanation: "Shu'ayb a appelé les habitants de Madyan à l'équité et à l'adoration de Dieu.",
    reference: "Coran, sourate 7, versets 85 à 93.",
    category: "Prophètes",
    difficulty: "confirme",
  },
  {
    question: "Quel prophète a demandé à Dieu de lui accorder un royaume que personne après lui ne posséderait ?",
    options: ["Dawud", "Sulayman", "Ibrahim", "Moussa"],
    correctAnswer: 1,
    explanation: "Sulayman a formulé cette demande dans son invocation.",
    reference: "Coran, sourate 38, verset 35.",
    category: "Invocations",
    difficulty: "confirme",
  },
  {
    question: "Quel signe a été donné à Zakariya après l'annonce de la naissance de Yahya ?",
    options: [
      "Il ne pouvait pas parler aux gens pendant trois nuits tout en étant sain",
      "Il perdit la vue",
      "Il fut transporté dans une autre ville",
      "Il entendit une voix venant du ciel",
    ],
    correctAnswer: 0,
    explanation: "Le signe annoncé à Zakariya était de ne pas parler aux gens durant trois nuits tout en étant en bonne santé.",
    reference: "Coran, sourate 19, versets 10 à 11.",
    category: "Prophètes",
    difficulty: "confirme",
  },
  {
    question: "Quel prophète est associé au peuple de 'Ad ?",
    options: ["Salih", "Hud", "Shu'ayb", "Lut"],
    correctAnswer: 1,
    explanation: "Hud a été envoyé au peuple de 'Ad.",
    reference: "Coran, sourate 7, versets 65 à 72.",
    category: "Prophètes",
    difficulty: "confirme",
  },
  {
    question: "Quelle invocation Ibrahim et Ismaïl ont-ils prononcée en élevant les fondations de la Kaaba ?",
    options: [
      "Rabbana taqabbal minna innaka anta as-sami'ul alim",
      "Rabbi inni lima anzalta ilayya min khayrin faqir",
      "La hawla wa la quwwata illa billah",
      "Astaghfirullah rabbi min kulli dhanbin",
    ],
    correctAnswer: 0,
    explanation: "Ibrahim et Ismaïl ont demandé à Dieu d'accepter leur œuvre.",
    reference: "Coran, sourate 2, verset 127.",
    category: "Invocations",
    difficulty: "confirme",
  },
  {
    question: "Quel prophète est désigné dans le Coran par le surnom Dhun-Nun ?",
    options: ["Yunus", "Ilyas", "Idris", "Alyasa"],
    correctAnswer: 0,
    explanation: "Dhun-Nun est une désignation de Yunus dans le récit coranique.",
    reference: "Coran, sourate 21, verset 87.",
    category: "Prophètes",
    difficulty: "confirme",
  },
];

async function main() {
  if (!process.env.MONGODB_URI) {
    throw new Error(
      "MONGODB_URI est introuvable. Vérifie backend-nodejs/.env."
    );
  }

  if (questions.length !== 30) {
    throw new Error(`30 questions attendues, ${questions.length} trouvées.`);
  }

  const niveaux = ["debutant", "intermediaire", "confirme"];

  for (const niveau of niveaux) {
    const total = questions.filter(
      (question) => question.difficulty === niveau
    ).length;

    if (total !== 10) {
      throw new Error(
        `Le niveau ${niveau} doit contenir 10 questions, actuellement ${total}.`
      );
    }
  }

  for (const [index, question] of questions.entries()) {
    if (
      !question.question ||
      !Array.isArray(question.options) ||
      question.options.length !== 4 ||
      question.options.some(
        (option) => typeof option !== "string" || !option.trim()
      ) ||
      !Number.isInteger(question.correctAnswer) ||
      question.correctAnswer < 0 ||
      question.correctAnswer > 3 ||
      !question.explanation ||
      !question.reference ||
      !question.category ||
      !niveaux.includes(question.difficulty)
    ) {
      throw new Error(`Question invalide à la position ${index + 1}.`);
    }
  }

  console.log("===== CONTRÔLE AVANT INSERTION =====");
  console.log("Questions préparées :", questions.length);

  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
  });

  const collection = mongoose.connection.collection("quiz_questions");

  const totalExistantes = await collection.countDocuments();
  const existantes = await collection.find({
    question: { $in: questions.map((question) => question.question) },
  }).toArray();

  console.log("Questions déjà présentes :", existantes.length);
  console.log("Questions dans la collection :", totalExistantes);

  const nouvellesQuestions = questions.filter(
    (question) =>
      !existantes.some(
        (existante) => existante.question === question.question
      )
  );

  console.log("Questions à insérer :", nouvellesQuestions.length);

  if (nouvellesQuestions.length === 0) {
    console.log("Aucune nouvelle question à insérer.");
    return;
  }

  if (!process.argv.includes("--apply")) {
    console.log("\nMODE SIMULATION : aucune insertion effectuée.");
    console.log("Après vérification, utilise : node seedQuizQuestions.js --apply");
    return;
  }

  const resultat = await QuizQuestion.insertMany(nouvellesQuestions, {
    ordered: true,
  });

  console.log("\n===== INSERTION TERMINÉE =====");
  console.log("Questions insérées :", resultat.length);

  const repartition = await collection.aggregate([
    { $match: { active: true } },
    {
      $group: {
        _id: "$difficulty",
        total: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]).toArray();

  console.log("\n===== RÉPARTITION DES QUESTIONS ACTIVES =====");
  console.log(repartition);
}

main()
  .catch((error) => {
    console.error("\nErreur seed quiz :", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  });
