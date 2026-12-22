
const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const QuizQuestion = require("../models/QuizQuestion");

const questions = [
  // ==========================================
  // DÉBUTANT : PROPHÈTES
  // ==========================================
  {
    question: "Quel prophète a été jeté dans le feu, mais Allah l'a rendu frais et sans danger ?",
    options: ["Moussa", "Ibrahim", "Nuh", "Youssouf"],
    correctAnswer: 1,
    explanation: "Le peuple d'Ibrahim l'a jeté dans le feu, mais Allah a ordonné au feu d'être frais et sans danger pour lui.",
    reference: "Coran, Al-Anbiya, 21:68-69",
    category: "Prophètes",
    difficulty: "debutant",
  },
  {
    question: "Quel prophète Allah a-t-Il honoré en lui adressant directement la parole ?",
    options: ["Moussa", "Issa", "Younous", "Dawoud"],
    correctAnswer: 0,
    explanation: "Le Coran indique qu'Allah a réellement adressé la parole à Moussa.",
    reference: "Coran, An-Nisa, 4:164",
    category: "Prophètes",
    difficulty: "debutant",
  },

  // ==========================================
  // CONFIRMÉ : CORAN
  // ==========================================
  {
    question: "Quelle sourate est la seule à commencer sans la formule « Bismillah ar-Rahman ar-Rahim » ?",
    options: ["Al-Anfal", "At-Tawbah", "Al-Maida", "Al-Kahf"],
    correctAnswer: 1,
    explanation: "La sourate At-Tawbah, neuvième sourate du Coran, ne comporte pas la formule Bismillah à son ouverture.",
    reference: "Coran, sourate 9",
    category: "Coran",
    difficulty: "confirme",
  },
  {
    question: "Dans quelle sourate trouve-t-on une deuxième formule « Bismillah ar-Rahman ar-Rahim » à l'intérieur du texte, dans une lettre de Soulayman ?",
    options: ["Al-Baqara", "An-Naml", "Youssouf", "Al-Imran"],
    correctAnswer: 1,
    explanation: "Dans la sourate An-Naml, la lettre envoyée par Soulayman à la reine de Saba commence par la formule Bismillah.",
    reference: "Coran, An-Naml, 27:30",
    category: "Coran",
    difficulty: "confirme",
  },
];

function normalize(value) {
  return value.trim().toLowerCase();
}

async function run() {
  try {
    console.log("===== CONTRÔLE AVANT INSERTION - LOT 3 =====");

    const expected = {
      debutant: {
        category: "Prophètes",
        count: 2,
      },
      confirme: {
        category: "Coran",
        count: 2,
      },
    };

    if (questions.length !== 4) {
      throw new Error(`Le lot doit contenir 4 questions. Trouvé : ${questions.length}`);
    }

    for (const [level, config] of Object.entries(expected)) {
      const count = questions.filter(
        (question) =>
          question.difficulty === level &&
          question.category === config.category
      ).length;

      if (count !== config.count) {
        throw new Error(
          `Répartition incorrecte pour ${level}/${config.category} : ${count}`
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
        !["debutant", "intermediaire", "confirme"].includes(
          question.difficulty
        )
      ) {
        throw new Error(`Question invalide à la position ${index + 1}`);
      }

      const normalized = normalize(question.question);

      if (seen.has(normalized)) {
        throw new Error(`Doublon dans le lot : ${question.question}`);
      }

      seen.add(normalized);
    }

    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI absent du fichier .env");
    }

    console.log(`Questions préparées : ${questions.length}`);
    console.log("Validation des champs : OK");
    console.log("Répartition par niveau et catégorie : OK");

    await mongoose.connect(process.env.MONGODB_URI);

    const existingQuestions = await QuizQuestion.find({})
      .select("question")
      .lean();

    const existingTexts = new Set(
      existingQuestions.map((item) => normalize(item.question))
    );

    const newQuestions = questions.filter(
      (question) => !existingTexts.has(normalize(question.question))
    );

    console.log("\n===== RÉSULTAT DU CONTRÔLE =====");
    console.log(`Questions déjà présentes : ${questions.length - newQuestions.length}`);
    console.log(`Questions à insérer : ${newQuestions.length}`);

    if (newQuestions.length === 0) {
      console.log("Aucune nouvelle question à insérer.");
      return;
    }

    if (!process.argv.includes("--apply")) {
      console.log("\nMODE SIMULATION : aucune insertion effectuée.");
      console.log(
        "Après vérification, lance : node scripts/seedQuizQuestionsBatch3.js --apply"
      );
      return;
    }

    const inserted = await QuizQuestion.insertMany(newQuestions);

    console.log(`\n${inserted.length} questions insérées avec succès.`);

    const counts = await QuizQuestion.aggregate([
      {
        $match: {
          active: true,
          $or: [
            { difficulty: "debutant", category: "Prophètes" },
            { difficulty: "confirme", category: "Coran" },
          ],
        },
      },
      {
        $group: {
          _id: {
            difficulty: "$difficulty",
            category: "$category",
          },
          total: { $sum: 1 },
        },
      },
      { $sort: { "_id.difficulty": 1 } },
    ]);

    console.log("\n===== NOUVEAUX TOTAUX =====");

    for (const item of counts) {
      console.log(
        `${item._id.difficulty} / ${item._id.category} : ${item.total}`
      );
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
