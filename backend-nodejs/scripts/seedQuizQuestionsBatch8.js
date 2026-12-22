const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const QuizQuestion = require("../models/QuizQuestion");

const questions = [
  {
    question: "Quelle sourate est appelée « le cœur du Coran » dans une tradition rapportée ?",
    options: ["Al-Baqara", "Yasin", "Al-Kahf", "Ar-Rahman"],
    correctAnswer: 1,
    explanation: "Yasin est appelée « le cœur du Coran » dans un récit rapporté, dont l'authenticité est discutée. Cette question porte sur l'appellation traditionnelle.",
    category: "Coran",
    difficulty: "intermediaire",
    reference: "Sunan al-Tirmidhi, 2887 (authenticité discutée)",
  },
  {
    question: "Quel prophète est mentionné dans la sourate Al-Kahf comme compagnon de Moussa ?",
    options: ["Haroun", "Yusha ibn Nun", "Youssouf", "Dawoud"],
    correctAnswer: 1,
    explanation: "Le compagnon de voyage de Moussa dans le récit de la sourate Al-Kahf est identifié dans la tradition comme Yusha ibn Nun.",
    category: "Coran",
    difficulty: "intermediaire",
    reference: "Coran, Al-Kahf 18:60-65",
  },
  {
    question: "Combien de fois le nom de Zakariya est-il mentionné dans le Coran ?",
    options: ["4 fois", "7 fois", "12 fois", "15 fois"],
    correctAnswer: 1,
    explanation: "Le nom de Zakariya apparaît sept fois dans le texte coranique.",
    category: "Coran",
    difficulty: "intermediaire",
    reference: "Concordance du Coran",
  },
  {
    question: "Quelle sourate contient deux prosternations de récitation selon la lecture courante ?",
    options: ["Al-Hajj", "Al-Mulk", "Al-Fajr", "Al-Qadr"],
    correctAnswer: 0,
    explanation: "La sourate Al-Hajj est connue pour contenir deux versets de prosternation selon de nombreuses écoles juridiques.",
    category: "Coran",
    difficulty: "intermediaire",
    reference: "Coran, Al-Hajj 22:18 et 22:77",
  },
  {
    question: "Dans quelle sourate se trouve le récit des gens de la caverne ?",
    options: ["Maryam", "Al-Kahf", "Al-Anbiya", "Luqman"],
    correctAnswer: 1,
    explanation: "Le récit des gens de la caverne est rapporté dans la sourate Al-Kahf.",
    category: "Coran",
    difficulty: "intermediaire",
    reference: "Coran, Al-Kahf 18:9-26",
  },
  {
    question: "Quel prophète a reçu les Psaumes (Az-Zabur) selon le Coran ?",
    options: ["Moussa", "Issa", "Dawoud", "Ibrahim"],
    correctAnswer: 2,
    explanation: "Allah indique avoir donné le Zabur à Dawoud.",
    category: "Coran",
    difficulty: "intermediaire",
    reference: "Coran, An-Nisa 4:163 ; Al-Isra 17:55",
  },
];

async function run() {
  try {
    console.log("===== CONTRÔLE AVANT INSERTION - LOT 8 =====");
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
        difficulty: "intermediaire",
      });

      console.log(`${uniqueQuestions.length} questions insérées.`);
      console.log(`Total Coran intermédiaire : ${total}`);
    } else {
      console.log("MODE SIMULATION : aucune insertion effectuée.");
      console.log("Pour insérer : node scripts/seedQuizQuestionsBatch8.js --apply");
    }
  } catch (error) {
    console.error("Erreur :", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

run();
