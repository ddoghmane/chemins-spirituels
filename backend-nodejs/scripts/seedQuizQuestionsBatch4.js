
const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const QuizQuestion = require("../models/QuizQuestion");

const questions = [
  {
    question: "Quel verset est connu sous le nom de Ayat al-Dayn et constitue le plus long verset du Coran ?",
    options: [
      "Al-Baqara, 2:255",
      "Al-Baqara, 2:282",
      "An-Nisa, 4:58",
      "Al-Maida, 5:3",
    ],
    correctAnswer: 1,
    explanation: "Le verset 282 de la sourate Al-Baqara traite notamment de la consignation des dettes et constitue le plus long verset du Coran.",
    reference: "Coran, Al-Baqara, 2:282",
    category: "Coran",
    difficulty: "confirme",
  },
  {
    question: "Dans quelle sourate trouve-t-on le verset qui mentionne que toutes les créatures vivantes ont été créées à partir de l'eau ?",
    options: [
      "Al-Anbiya",
      "Al-Mulk",
      "Al-Fajr",
      "Al-Qadr",
    ],
    correctAnswer: 0,
    explanation: "Le verset indique qu'Allah a fait de l'eau l'origine de toute chose vivante.",
    reference: "Coran, Al-Anbiya, 21:30",
    category: "Coran",
    difficulty: "confirme",
  },
];

async function run() {
  try {
    console.log("===== CONTRÔLE AVANT INSERTION - LOT 4 =====");

    if (questions.length !== 2) {
      throw new Error("Le lot doit contenir exactement 2 questions.");
    }

    for (const [index, question] of questions.entries()) {
      if (
        !question.question ||
        !Array.isArray(question.options) ||
        question.options.length !== 4 ||
        question.options.some((option) => !option.trim()) ||
        !Number.isInteger(question.correctAnswer) ||
        question.correctAnswer < 0 ||
        question.correctAnswer > 3 ||
        !question.explanation ||
        !question.reference ||
        question.category !== "Coran" ||
        question.difficulty !== "confirme"
      ) {
        throw new Error(`Question invalide : ${index + 1}`);
      }
    }

    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI absent du fichier .env");
    }

    console.log("Questions préparées : 2");
    console.log("Validation des champs : OK");

    await mongoose.connect(process.env.MONGODB_URI);

    const existing = await QuizQuestion.find({
      question: { $in: questions.map((item) => item.question) },
    }).select("question").lean();

    const existingTexts = new Set(
      existing.map((item) => item.question.trim().toLowerCase())
    );

    const newQuestions = questions.filter(
      (item) => !existingTexts.has(item.question.trim().toLowerCase())
    );

    console.log(`Questions déjà présentes : ${existing.length}`);
    console.log(`Questions à insérer : ${newQuestions.length}`);

    if (newQuestions.length === 0) {
      console.log("Aucune insertion nécessaire.");
      return;
    }

    if (!process.argv.includes("--apply")) {
      console.log("MODE SIMULATION : aucune insertion effectuée.");
      console.log("Pour insérer : node scripts/seedQuizQuestionsBatch4.js --apply");
      return;
    }

    const inserted = await QuizQuestion.insertMany(newQuestions);
    console.log(`${inserted.length} questions insérées.`);

    const total = await QuizQuestion.countDocuments({
      active: true,
      difficulty: "confirme",
      category: "Coran",
    });

    console.log(`Total Coran confirmé : ${total}`);
  } catch (error) {
    console.error("Erreur :", error.message);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

run();
