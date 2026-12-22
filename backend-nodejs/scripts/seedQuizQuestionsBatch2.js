
const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const QuizQuestion = require("../models/QuizQuestion");

const questions = [
  // ==========================================
  // DÉBUTANT : 10 QUESTIONS
  // ==========================================
  {
    question: "Quelle sourate ouvre le Coran ?",
    options: ["Al-Baqara", "Al-Fatiha", "Al-Ikhlas", "An-Nas"],
    correctAnswer: 1,
    explanation: "La sourate Al-Fatiha est la première sourate du Coran. Son nom signifie « L'Ouverture ».",
    reference: "Coran, sourate 1",
    category: "Coran",
    difficulty: "debutant"
  },
  {
    question: "Quelle est la plus longue sourate du Coran ?",
    options: ["Al-Imran", "An-Nisa", "Al-Baqara", "Al-Maida"],
    correctAnswer: 2,
    explanation: "Al-Baqara est la plus longue sourate du Coran, avec 286 versets.",
    reference: "Coran, sourate 2",
    category: "Coran",
    difficulty: "debutant"
  },
  {
    question: "Dans quelle sourate trouve-t-on le verset du Trône (Ayat al-Kursi) ?",
    options: ["Al-Fatiha", "Al-Baqara", "Yasin", "Al-Mulk"],
    correctAnswer: 1,
    explanation: "Le verset du Trône se trouve dans la sourate Al-Baqara, au verset 255.",
    reference: "Coran, Al-Baqara, 2:255",
    category: "Coran",
    difficulty: "debutant"
  },
  {
    question: "Quel prophète a été avalé par un grand poisson ?",
    options: ["Moussa", "Youssouf", "Younous", "Ibrahim"],
    correctAnswer: 2,
    explanation: "Younous a été avalé par un poisson. Le Coran évoque cet événement dans le récit de son histoire.",
    reference: "Coran, As-Saffat, 37:142-144",
    category: "Prophètes",
    difficulty: "debutant"
  },
  {
    question: "Quel mois est mentionné comme celui de la révélation du Coran ?",
    options: ["Mouharram", "Ramadan", "Rajab", "Chawwal"],
    correctAnswer: 1,
    explanation: "Le Coran indique que le mois de Ramadan est celui durant lequel le Coran a été révélé.",
    reference: "Coran, Al-Baqara, 2:185",
    category: "Coran",
    difficulty: "debutant"
  },
  {
    question: "Quel prophète est le père de Youssouf ?",
    options: ["Ibrahim", "Yaqub", "Ismail", "Moussa"],
    correctAnswer: 1,
    explanation: "Youssouf est le fils de Yaqub. Leur histoire est notamment racontée dans la sourate Youssouf.",
    reference: "Coran, Youssouf, 12:4-6",
    category: "Prophètes",
    difficulty: "debutant"
  },
  {
    question: "Quel prophète a construit une arche sur ordre d'Allah ?",
    options: ["Nuh", "Hud", "Salih", "Lout"],
    correctAnswer: 0,
    explanation: "Nuh a reçu l'ordre de construire une arche avant le déluge.",
    reference: "Coran, Hud, 11:37",
    category: "Prophètes",
    difficulty: "debutant"
  },
  {
    question: "Comment s'appelle la mère de Issa (Jésus) dans le Coran ?",
    options: ["Asiya", "Hajar", "Maryam", "Hawwa"],
    correctAnswer: 2,
    explanation: "Maryam est la mère de Issa. Une sourate entière du Coran porte son nom.",
    reference: "Coran, Al-Imran, 3:45-47",
    category: "Prophètes",
    difficulty: "debutant"
  },
  {
    question: "Quel nom d'Allah signifie « Le Tout Miséricordieux » ?",
    options: ["Al-Malik", "Ar-Rahman", "Al-Aziz", "Al-Khaliq"],
    correctAnswer: 1,
    explanation: "Ar-Rahman exprime l'immense miséricorde d'Allah.",
    reference: "Coran, Al-Fatiha, 1:1",
    category: "Noms d'Allah",
    difficulty: "debutant"
  },
  {
    question: "Quelle sourate porte le nom de la famille de Imran ?",
    options: ["An-Nisa", "Al-Imran", "Al-Anfal", "Al-Araf"],
    correctAnswer: 1,
    explanation: "La troisième sourate du Coran s'intitule Al-Imran, c'est-à-dire la famille d'Imran.",
    reference: "Coran, sourate 3",
    category: "Coran",
    difficulty: "debutant"
  },

  // ==========================================
  // INTERMÉDIAIRE : 10 QUESTIONS
  // ==========================================
  {
    question: "Quel prophète a interprété le rêve du roi d'Égypte concernant sept vaches grasses et sept vaches maigres ?",
    options: ["Moussa", "Youssouf", "Dawoud", "Soulayman"],
    correctAnswer: 1,
    explanation: "Youssouf a interprété le rêve du roi en annonçant sept années d'abondance suivies de sept années difficiles.",
    reference: "Coran, Youssouf, 12:43-49",
    category: "Prophètes",
    difficulty: "intermediaire"
  },
  {
    question: "Quel prophète a reçu le Zabour (les Psaumes) ?",
    options: ["Dawoud", "Ibrahim", "Haroun", "Zakariya"],
    correctAnswer: 0,
    explanation: "Le Coran indique qu'Allah a accordé le Zabour au prophète Dawoud.",
    reference: "Coran, An-Nisa, 4:163",
    category: "Prophètes",
    difficulty: "intermediaire"
  },
  {
    question: "Quel prophète pouvait comprendre le langage des oiseaux ?",
    options: ["Yahya", "Issa", "Soulayman", "Idris"],
    correctAnswer: 2,
    explanation: "Soulayman explique dans le Coran qu'il a reçu la connaissance du langage des oiseaux.",
    reference: "Coran, An-Naml, 27:16",
    category: "Prophètes",
    difficulty: "intermediaire"
  },
  {
    question: "Quel prophète a élevé les fondations de la Kaaba avec son fils Ismail ?",
    options: ["Moussa", "Ibrahim", "Nuh", "Yaqub"],
    correctAnswer: 1,
    explanation: "Ibrahim et Ismail ont élevé les fondations de la Maison sacrée en invoquant Allah.",
    reference: "Coran, Al-Baqara, 2:127",
    category: "Prophètes",
    difficulty: "intermediaire"
  },
  {
    question: "Combien de nuits Moussa devait-il compléter avant de recevoir la révélation mentionnée dans la sourate Al-Araf ?",
    options: ["Dix nuits", "Trente nuits", "Quarante nuits", "Cinquante nuits"],
    correctAnswer: 2,
    explanation: "Le Coran mentionne trente nuits complétées par dix nuits, soit quarante nuits au total.",
    reference: "Coran, Al-Araf, 7:142",
    category: "Prophètes",
    difficulty: "intermediaire"
  },
  {
    question: "Quel prophète a reçu le miracle de parler alors qu'il était encore au berceau ?",
    options: ["Issa", "Youssouf", "Ismail", "Haroun"],
    correctAnswer: 0,
    explanation: "Issa a parlé depuis le berceau pour annoncer qu'il était serviteur d'Allah et prophète.",
    reference: "Coran, Maryam, 19:29-30",
    category: "Prophètes",
    difficulty: "intermediaire"
  },
  {
    question: "Quel peuple est associé à la reine de Saba dans le récit du prophète Soulayman ?",
    options: ["Les Aad", "Les Thamoud", "Le peuple de Saba", "Le peuple de Madyan"],
    correctAnswer: 2,
    explanation: "Le Coran raconte l'histoire d'une reine qui gouvernait le peuple de Saba et qui reçut une lettre de Soulayman.",
    reference: "Coran, An-Naml, 27:22-44",
    category: "Prophètes",
    difficulty: "intermediaire"
  },
  {
    question: "Quelle sourate raconte en détail l'histoire du prophète Youssouf ?",
    options: ["Al-Kahf", "Youssouf", "Al-Qasas", "Maryam"],
    correctAnswer: 1,
    explanation: "La sourate Youssouf raconte son histoire, depuis son rêve jusqu'à ses retrouvailles avec sa famille.",
    reference: "Coran, sourate 12",
    category: "Coran",
    difficulty: "intermediaire"
  },
  {
    question: "Quel prophète a reçu le miracle de voir son bâton se transformer en serpent ?",
    options: ["Ibrahim", "Moussa", "Nuh", "Dawoud"],
    correctAnswer: 1,
    explanation: "Allah a accordé à Moussa le miracle du bâton qui se transforma en serpent manifeste devant Pharaon.",
    reference: "Coran, Al-Araf, 7:107",
    category: "Prophètes",
    difficulty: "intermediaire"
  },
  {
    question: "Dans quelle sourate trouve-t-on le récit des gens de la caverne ?",
    options: ["Al-Kahf", "Al-Mulk", "Al-Waqia", "Ar-Rahman"],
    correctAnswer: 0,
    explanation: "La sourate Al-Kahf raconte l'histoire des jeunes gens qui se réfugièrent dans une caverne.",
    reference: "Coran, Al-Kahf, 18:9-26",
    category: "Coran",
    difficulty: "intermediaire"
  },

  // ==========================================
  // CONFIRMÉ : 10 QUESTIONS
  // ==========================================
  {
    question: "Quel prophète a été envoyé au peuple des Aad ?",
    options: ["Salih", "Hud", "Shuayb", "Lout"],
    correctAnswer: 1,
    explanation: "Hud a été envoyé au peuple des Aad pour l'appeler à adorer Allah seul.",
    reference: "Coran, Hud, 11:50",
    category: "Prophètes",
    difficulty: "confirme"
  },
  {
    question: "Quel prophète a été envoyé au peuple des Thamoud ?",
    options: ["Hud", "Salih", "Younous", "Idris"],
    correctAnswer: 1,
    explanation: "Salih a été envoyé aux Thamoud. Le signe qui leur fut donné était une chamelle.",
    reference: "Coran, Al-Araf, 7:73",
    category: "Prophètes",
    difficulty: "confirme"
  },
  {
    question: "Quel personnage du Coran était connu pour sa grande richesse et fut englouti avec sa demeure ?",
    options: ["Haman", "Qaroun", "Abou Lahab", "Talout"],
    correctAnswer: 1,
    explanation: "Qaroun était orgueilleux en raison de ses richesses. Allah le fit engloutir avec sa demeure.",
    reference: "Coran, Al-Qasas, 28:76-82",
    category: "Coran",
    difficulty: "confirme"
  },
  {
    question: "Quel dignitaire Pharaon charge-t-il de construire une tour élevée pour atteindre le Dieu de Moussa ?",
    options: ["Qaroun", "Haman", "Jalout", "Abou Lahab"],
    correctAnswer: 1,
    explanation: "Pharaon demande à Haman de construire une tour élevée dans le cadre de son opposition au message de Moussa.",
    reference: "Coran, Al-Qasas, 28:38",
    category: "Coran",
    difficulty: "confirme"
  },
  {
    question: "Comment le Coran désigne-t-il Younous dans le verset 21:87 ?",
    options: ["Dhul-Qarnayn", "Dhun-Nun", "Dhul-Kifl", "Al-Khidr"],
    correctAnswer: 1,
    explanation: "Le verset désigne Younous par l'expression Dhun-Nun, généralement comprise comme « l'homme au poisson ».",
    reference: "Coran, Al-Anbiya, 21:87",
    category: "Prophètes",
    difficulty: "confirme"
  },
  {
    question: "Quel peuple est évoqué dans la sourate Al-Buruj à travers le récit des gens de la fosse ?",
    options: ["Les gens de la caverne", "Les gens de la fosse", "Le peuple de Saba", "Le peuple de Lout"],
    correctAnswer: 1,
    explanation: "La sourate Al-Buruj évoque les gens de la fosse qui persécutèrent les croyants en raison de leur foi.",
    reference: "Coran, Al-Buruj, 85:4-10",
    category: "Coran",
    difficulty: "confirme"
  },
  {
    question: "Quel peuple a été frappé par une inondation après s'être détourné des bienfaits de ses jardins ?",
    options: ["Le peuple de Saba", "Les Thamoud", "Les Aad", "Le peuple de Madyan"],
    correctAnswer: 0,
    explanation: "Le Coran raconte que le peuple de Saba a subi l'inondation d'Al-Arim après s'être détourné de la reconnaissance envers Allah.",
    reference: "Coran, Saba, 34:15-17",
    category: "Coran",
    difficulty: "confirme"
  },
  {
    question: "Quel prophète a été envoyé au peuple de Madyan ?",
    options: ["Shuayb", "Hud", "Salih", "Yahya"],
    correctAnswer: 0,
    explanation: "Shuayb a appelé le peuple de Madyan à adorer Allah et à être juste dans les mesures et les balances.",
    reference: "Coran, Hud, 11:84-85",
    category: "Prophètes",
    difficulty: "confirme"
  },
  {
    question: "Quel prophète est mentionné dans le Coran comme ayant reçu la sagesse et la capacité de juger les différends ?",
    options: ["Dawoud", "Younous", "Haroun", "Zakariya"],
    correctAnswer: 0,
    explanation: "Le Coran mentionne qu'Allah a donné à Dawoud la sagesse et le discernement.",
    reference: "Coran, Sad, 38:20",
    category: "Prophètes",
    difficulty: "confirme"
  },
  {
    question: "Quel événement est évoqué dans le verset 3:123 comme une victoire accordée par Allah aux croyants ?",
    options: ["La bataille de Uhud", "La bataille de Badr", "La conquête de La Mecque", "La bataille de Hunayn"],
    correctAnswer: 1,
    explanation: "Le verset rappelle qu'Allah a accordé la victoire aux croyants à Badr alors qu'ils étaient en situation d'infériorité.",
    reference: "Coran, Al-Imran, 3:123",
    category: "Coran",
    difficulty: "confirme"
  }
];

async function run() {
  try {
    console.log("===== CONTRÔLE AVANT INSERTION - LOT 2 =====");

    const expectedPerLevel = 10;
    const levels = ["debutant", "intermediaire", "confirme"];

    if (questions.length !== 30) {
      throw new Error(
        `Le script doit contenir 30 questions. Trouvé : ${questions.length}`
      );
    }

    for (const level of levels) {
      const count = questions.filter(
        (question) => question.difficulty === level
      ).length;

      if (count !== expectedPerLevel) {
        throw new Error(
          `Le niveau ${level} doit contenir 10 questions. Trouvé : ${count}`
        );
      }
    }

    const seen = new Set();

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
        !levels.includes(question.difficulty)
      ) {
        throw new Error(
          `Question invalide à la position ${index + 1} : ${question.question}`
        );
      }

      const normalized = question.question.trim().toLowerCase();

      if (seen.has(normalized)) {
        throw new Error(`Doublon dans le nouveau lot : ${question.question}`);
      }

      seen.add(normalized);
    }

    console.log(`Questions préparées : ${questions.length}`);
    console.log("Validation des champs : OK");
    console.log("Répartition par difficulté : OK");

    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI est absent du fichier .env");
    }

    await mongoose.connect(process.env.MONGODB_URI);

    const existingQuestions = await QuizQuestion.find({
      question: {
        $in: questions.map((question) => question.question),
      },
    }).select("question");

    const existingTexts = new Set(
      existingQuestions.map((question) =>
        question.question.trim().toLowerCase()
      )
    );

    const newQuestions = questions.filter(
      (question) => !existingTexts.has(question.question.trim().toLowerCase())
    );

    console.log("\n===== RÉSULTAT DU CONTRÔLE =====");
    console.log(`Questions déjà présentes : ${existingQuestions.length}`);
    console.log(`Questions à insérer : ${newQuestions.length}`);

    if (newQuestions.length === 0) {
      console.log("Aucune nouvelle question à insérer.");
      return;
    }

    if (!process.argv.includes("--apply")) {
      console.log("\nMODE SIMULATION : aucune insertion effectuée.");
      console.log(
        "Après vérification, lance : node scripts/seedQuizQuestionsBatch2.js --apply"
      );
      return;
    }

    const inserted = await QuizQuestion.insertMany(newQuestions);

    console.log(`\n${inserted.length} questions insérées avec succès.`);

    const counts = await QuizQuestion.aggregate([
      { $match: { active: true } },
      {
        $group: {
          _id: "$difficulty",
          total: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    console.log("\n===== TOTAL DES QUESTIONS ACTIVES =====");

    for (const item of counts) {
      console.log(`${item._id} : ${item.total}`);
    }
  } catch (error) {
    console.error("\nErreur :", error.message);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

run();
