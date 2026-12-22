const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const QuizQuestion = require("../models/QuizQuestion");

const questions = [
  {
    question: "Quelle sourate est connue sous le nom de « Le Monothéisme pur » (Al-Ikhlas) ?",
    options: ["Sourate 112", "Sourate 113", "Sourate 114", "Sourate 111"],
    correctAnswer: 0,
    explanation: "La sourate Al-Ikhlas est la 112e sourate du Coran. Elle affirme l'unicité absolue d'Allah.",
    category: "Coran",
    difficulty: "debutant",
    reference: "Coran, sourate 112",
  },
  {
    question: "Quelle sourate est récitée pour demander la protection contre le mal des êtres créés ?",
    options: ["Al-Falaq", "Al-Kawthar", "Al-Asr", "Al-Maun"],
    correctAnswer: 0,
    explanation: "La sourate Al-Falaq demande la protection du Seigneur de l'aube contre différents maux.",
    category: "Coran",
    difficulty: "debutant",
    reference: "Coran, sourate 113, versets 1-5",
  },
];

async function run() {
  try {
    console.log("===== CONTRÔLE AVANT INSERTION - LOT 11 =====");
    console.log(`Questions préparées : ${questions.length}`);

    for (const [index, q] of questions.entries()) {
      if (
        !q.question ||
        !Array.isArray(q.options) ||
        q.options.length !== 4 ||
        !Number.isInteger(q.correctAnswer) ||
        q.correctAnswer < 0 ||
        q.correctAnswer > 3 ||
        !q.explanation ||
        !q.category ||
        !q.difficulty ||
        !q.reference
      ) {
        throw new Error(`Question invalide à la position ${index + 1}`);
      }
    }

    console.log("Validation des champs : OK");

    await mongoose.connect(process.env.MONGODB_URI);

    const existingQuestions = await QuizQuestion.find({
      question: { $in: questions.map((q) => q.question) },
    }).select("question");

    const existingTexts = new Set(
      existingQuestions.map((q) => q.question)
    );

    const uniqueQuestions = questions.filter(
      (q) => !existingTexts.has(q.question)
    );

    console.log(`Questions déjà présentes : ${existingTexts.size}`);
    console.log(`Questions à insérer : ${uniqueQuestions.length}`);

    if (process.argv.includes("--apply")) {
      if (uniqueQuestions.length > 0) {
        await QuizQuestion.insertMany(uniqueQuestions);
      }

      const total = await QuizQuestion.countDocuments({
        category: "Coran",
        difficulty: "debutant",
      });

      console.log(`${uniqueQuestions.length} questions insérées.`);
      console.log(`Total Coran débutant : ${total}`);
    } else {
      console.log("MODE SIMULATION : aucune insertion effectuée.");
      console.log("Pour insérer : node scripts/seedQuizQuestionsBatch11.js --apply");
    }
  } catch (error) {
    console.error("Erreur :", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

run();
