const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const QuizQuestion = require("../models/QuizQuestion");

const questions = [
  {
    question: "Quelle sourate ouvre le Coran ?",
    options: ["Al-Baqara", "Al-Fatiha", "Al-Ikhlas", "An-Nas"],
    correctAnswer: 1,
    explanation: "La sourate Al-Fatiha est la première sourate du Coran.",
    category: "Coran",
    difficulty: "debutant",
    reference: "Coran, sourate 1",
  },
  {
    question: "Combien de sourates compte le Coran ?",
    options: ["100", "110", "114", "120"],
    correctAnswer: 2,
    explanation: "Le Coran comprend 114 sourates.",
    category: "Coran",
    difficulty: "debutant",
    reference: "Coran",
  },
  {
    question: "Quelle sourate porte le nom de la Vache ?",
    options: ["Al-Imran", "Al-Baqara", "An-Nisa", "Al-Maida"],
    correctAnswer: 1,
    explanation: "Al-Baqara signifie « la Vache » en arabe.",
    category: "Coran",
    difficulty: "debutant",
    reference: "Coran, sourate 2",
  },
  {
    question: "Dans quelle sourate trouve-t-on le verset du Trône (Ayat al-Kursi) ?",
    options: ["Al-Fatiha", "Al-Baqara", "Yasin", "Al-Mulk"],
    correctAnswer: 1,
    explanation: "Le verset du Trône se trouve dans Al-Baqara, au verset 255.",
    category: "Coran",
    difficulty: "debutant",
    reference: "Coran, Al-Baqara 2:255",
  },
];

async function run() {
  try {
    console.log("===== CONTRÔLE AVANT INSERTION - LOT 6 =====");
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
      console.log("Pour insérer : node scripts/seedQuizQuestionsBatch6.js --apply");
    }
  } catch (error) {
    console.error("Erreur :", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

run();
