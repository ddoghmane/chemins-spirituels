const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const QuizQuestion = require("../models/QuizQuestion");

const questions = [
  {
    question: "Que signifie le nom Al-Quddus ?",
    options: ["Le Très Saint", "Le Pourvoyeur", "Le Protecteur", "Le Créateur"],
    correctAnswer: 0,
    explanation: "Al-Quddus désigne Allah comme Celui qui est parfaitement pur et exempt de toute imperfection.",
    category: "Noms d'Allah",
    difficulty: "intermediaire",
    reference: "Coran, Al-Hashr 59:23",
  },
  {
    question: "Que signifie le nom Al-Muhaymin ?",
    options: ["Le Sage", "Le Préservateur et Celui qui veille sur toute chose", "Le Pardonneur", "Le Très Miséricordieux"],
    correctAnswer: 1,
    explanation: "Al-Muhaymin exprime l'idée de Celui qui veille sur toute chose et la préserve.",
    category: "Noms d'Allah",
    difficulty: "intermediaire",
    reference: "Coran, Al-Hashr 59:23",
  },
  {
    question: "Que signifie le nom Al-Aziz ?",
    options: ["Le Tout-Puissant et l'Irrésistible", "Le Doux", "Le Guide", "Le Bienveillant"],
    correctAnswer: 0,
    explanation: "Al-Aziz désigne Celui dont la puissance et la dignité sont absolues.",
    category: "Noms d'Allah",
    difficulty: "intermediaire",
    reference: "Coran, Al-Hashr 59:23",
  },
  {
    question: "Que signifie le nom Al-Jabbar ?",
    options: ["Le Créateur", "Le Contraignant, Celui dont la volonté s'accomplit", "Le Pardonneur", "Le Très Patient"],
    correctAnswer: 1,
    explanation: "Al-Jabbar exprime la puissance souveraine d'Allah, dont rien ne peut empêcher la volonté.",
    category: "Noms d'Allah",
    difficulty: "intermediaire",
    reference: "Coran, Al-Hashr 59:23",
  },
  {
    question: "Que signifie le nom Al-Mutakabbir ?",
    options: ["Le Très Grand, Celui qui possède la grandeur absolue", "Le Pourvoyeur", "Le Vivant", "Le Doux"],
    correctAnswer: 0,
    explanation: "Al-Mutakabbir désigne Celui à qui appartient la grandeur et la majesté absolues.",
    category: "Noms d'Allah",
    difficulty: "intermediaire",
    reference: "Coran, Al-Hashr 59:23",
  },
  {
    question: "Que signifie le nom Al-Wakil ?",
    options: ["Le Témoin", "Le Garant et Celui à qui l'on confie ses affaires", "Le Créateur", "Le Roi"],
    correctAnswer: 1,
    explanation: "Al-Wakil désigne Celui en qui l'on peut placer sa confiance et à qui l'on confie ses affaires.",
    category: "Noms d'Allah",
    difficulty: "intermediaire",
    reference: "Coran, Al-Imran 3:173",
  },
  {
    question: "Que signifie le nom Al-Latif ?",
    options: ["Le Subtil et le Bienveillant", "Le Vengeur", "Le Très Fort", "Le Juge"],
    correctAnswer: 0,
    explanation: "Al-Latif désigne Celui dont la bonté et la connaissance atteignent les aspects les plus subtils.",
    category: "Noms d'Allah",
    difficulty: "intermediaire",
    reference: "Coran, Al-Anam 6:103",
  },
  {
    question: "Que signifie le nom Al-Hafiz ?",
    options: ["Le Pardonneur", "Le Préservateur", "Le Roi", "Le Créateur"],
    correctAnswer: 1,
    explanation: "Al-Hafiz désigne Celui qui préserve et protège toute chose.",
    category: "Noms d'Allah",
    difficulty: "intermediaire",
    reference: "Coran, Hud 11:57",
  },
  {
    question: "Que signifie le nom Al-Wadud ?",
    options: ["Le Très Aimant", "Le Tout-Puissant", "Le Juge", "Le Pourvoyeur"],
    correctAnswer: 0,
    explanation: "Al-Wadud désigne Allah comme Celui qui aime abondamment et qui est digne d'amour.",
    category: "Noms d'Allah",
    difficulty: "intermediaire",
    reference: "Coran, Hud 11:90 ; Al-Buruj 85:14",
  },
];

async function run() {
  try {
    console.log("===== CONTRÔLE AVANT INSERTION - LOT 9 =====");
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
        difficulty: "intermediaire",
      });

      console.log(`${uniqueQuestions.length} questions insérées.`);
      console.log(`Total Noms d'Allah intermédiaire : ${total}`);
    } else {
      console.log("MODE SIMULATION : aucune insertion effectuée.");
      console.log("Pour insérer : node scripts/seedQuizQuestionsBatch9.js --apply");
    }
  } catch (error) {
    console.error("Erreur :", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

run();
