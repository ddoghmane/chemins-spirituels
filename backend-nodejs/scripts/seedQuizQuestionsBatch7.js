const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const QuizQuestion = require("../models/QuizQuestion");

const questions = [
  {
    question: "Que signifie le nom Ar-Rahman ?",
    options: ["Le Tout Miséricordieux", "Le Créateur", "Le Roi", "Le Sage"],
    correctAnswer: 0,
    explanation: "Ar-Rahman désigne Celui dont la miséricorde est immense et universelle.",
    category: "Noms d'Allah",
    difficulty: "debutant",
    reference: "Coran, Al-Fatiha 1:1",
  },
  {
    question: "Que signifie le nom Ar-Rahim ?",
    options: ["Le Puissant", "Le Très Miséricordieux", "Le Protecteur", "Le Savant"],
    correctAnswer: 1,
    explanation: "Ar-Rahim signifie le Très Miséricordieux.",
    category: "Noms d'Allah",
    difficulty: "debutant",
    reference: "Coran, Al-Fatiha 1:3",
  },
  {
    question: "Que signifie le nom Al-Khaliq ?",
    options: ["Le Créateur", "Le Pardonneur", "Le Pourvoyeur", "Le Juge"],
    correctAnswer: 0,
    explanation: "Al-Khaliq désigne Allah en tant que Créateur de toute chose.",
    category: "Noms d'Allah",
    difficulty: "debutant",
    reference: "Coran, Al-Hashr 59:24",
  },
  {
    question: "Que signifie le nom Al-Ghafur ?",
    options: ["Le Roi", "Le Pardonneur", "Le Vivant", "Le Guide"],
    correctAnswer: 1,
    explanation: "Al-Ghafur signifie Celui qui pardonne abondamment.",
    category: "Noms d'Allah",
    difficulty: "debutant",
    reference: "Coran, Al-Baqara 2:173",
  },
  {
    question: "Que signifie le nom As-Sami' ?",
    options: ["Celui qui voit tout", "Celui qui entend tout", "Le Créateur", "Le Sage"],
    correctAnswer: 1,
    explanation: "As-Sami' signifie Celui qui entend toute chose.",
    category: "Noms d'Allah",
    difficulty: "debutant",
    reference: "Coran, Al-Baqara 2:127",
  },
  {
    question: "Que signifie le nom Al-Basir ?",
    options: ["Celui qui voit tout", "Le Pardonneur", "Le Pourvoyeur", "Le Très Miséricordieux"],
    correctAnswer: 0,
    explanation: "Al-Basir signifie Celui qui voit toute chose.",
    category: "Noms d'Allah",
    difficulty: "debutant",
    reference: "Coran, An-Nisa 4:58",
  },
  {
    question: "Que signifie le nom Al-Alim ?",
    options: ["Le Fort", "Le Savant", "Le Roi", "Le Protecteur"],
    correctAnswer: 1,
    explanation: "Al-Alim désigne Celui dont la science englobe toute chose.",
    category: "Noms d'Allah",
    difficulty: "debutant",
    reference: "Coran, Al-Baqara 2:29",
  },
  {
    question: "Que signifie le nom Al-Hakim ?",
    options: ["Le Sage", "Le Créateur", "Le Pardonneur", "Le Vivant"],
    correctAnswer: 0,
    explanation: "Al-Hakim signifie Le Sage, Celui dont les décisions sont empreintes de sagesse.",
    category: "Noms d'Allah",
    difficulty: "debutant",
    reference: "Coran, Al-Baqara 2:32",
  },
];

async function run() {
  try {
    console.log("===== CONTRÔLE AVANT INSERTION - LOT 7 =====");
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
        category: "Noms d'Allah",
        difficulty: "debutant",
      });

      console.log(`${uniqueQuestions.length} questions insérées.`);
      console.log(`Total Noms d'Allah débutant : ${total}`);
    } else {
      console.log("MODE SIMULATION : aucune insertion effectuée.");
      console.log("Pour insérer : node scripts/seedQuizQuestionsBatch7.js --apply");
    }
  } catch (error) {
    console.error("Erreur :", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

run();
