
const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const QuizQuestion = require("../models/QuizQuestion");

const questions = [
  {
    question: "Combien de piliers compte l'islam ?",
    options: ["Trois", "Quatre", "Cinq", "Six"],
    correctAnswer: 2,
    explanation: "L'islam repose sur cinq piliers : l'attestation de foi, la prière, l'aumône obligatoire, le jeûne du Ramadan et le pèlerinage pour celui qui en a la capacité.",
    reference: "Sahih al-Bukhari, 8 ; Sahih Muslim, 16",
    category: "Connaissances religieuses",
    difficulty: "debutant",
  },
  {
    question: "Combien de prières obligatoires un musulman accomplit-il chaque jour ?",
    options: ["Trois", "Quatre", "Cinq", "Six"],
    correctAnswer: 2,
    explanation: "Les cinq prières quotidiennes obligatoires sont Fajr, Dhuhr, Asr, Maghrib et Isha.",
    reference: "Sahih al-Bukhari, 46 ; Sahih Muslim, 11",
    category: "Connaissances religieuses",
    difficulty: "debutant",
  },
  {
    question: "Quelle est la direction vers laquelle les musulmans se tournent pour prier ?",
    options: ["Jérusalem", "La Kaaba à La Mecque", "Médine", "Le mont Sinaï"],
    correctAnswer: 1,
    explanation: "Les musulmans s'orientent vers la Kaaba, située dans la Mosquée sacrée de La Mecque, pendant la prière.",
    reference: "Coran, Al-Baqara, 2:144",
    category: "Connaissances religieuses",
    difficulty: "debutant",
  },
  {
    question: "Quel est le nom du pèlerinage obligatoire à La Mecque pour celui qui en a les moyens ?",
    options: ["La Omra", "Le Hajj", "L'I'tikaf", "La Hijra"],
    correctAnswer: 1,
    explanation: "Le Hajj est un pilier de l'islam et une obligation pour toute personne qui en possède la capacité.",
    reference: "Coran, Al-Imran, 3:97",
    category: "Connaissances religieuses",
    difficulty: "debutant",
  },
  {
    question: "Quelle fête marque la fin du mois de Ramadan ?",
    options: ["Aïd al-Adha", "Aïd al-Fitr", "Achoura", "Mawlid"],
    correctAnswer: 1,
    explanation: "Aïd al-Fitr est la fête qui marque la fin du jeûne du mois de Ramadan.",
    reference: "Sahih al-Bukhari, 909 ; Sahih Muslim, 892",
    category: "Connaissances religieuses",
    difficulty: "debutant",
  },
  {
    question: "Comment s'appelle l'appel à la prière en islam ?",
    options: ["Adhan", "Iqama", "Khutba", "Tasbih"],
    correctAnswer: 0,
    explanation: "L'Adhan est l'appel qui annonce l'entrée de l'heure de la prière obligatoire.",
    reference: "Sahih al-Bukhari, 604 ; Sahih Muslim, 377",
    category: "Connaissances religieuses",
    difficulty: "debutant",
  },
  {
    question: "Quelle est la nuit décrite dans le Coran comme meilleure que mille mois ?",
    options: ["Laylat al-Miraj", "Laylat al-Qadr", "Laylat al-Bara'a", "Laylat al-Jumu'a"],
    correctAnswer: 1,
    explanation: "Laylat al-Qadr est la nuit du destin, décrite dans le Coran comme meilleure que mille mois.",
    reference: "Coran, Al-Qadr, 97:1-3",
    category: "Connaissances religieuses",
    difficulty: "debutant",
  },
  {
    question: "Quel est le nom de l'aumône obligatoire prélevée sur certaines richesses lorsque les conditions sont réunies ?",
    options: ["Sadaqa", "Zakat", "Fidya", "Kaffara"],
    correctAnswer: 1,
    explanation: "La Zakat est une obligation religieuse qui concerne certaines richesses lorsque les conditions prévues sont remplies.",
    reference: "Coran, At-Tawbah, 9:103",
    category: "Connaissances religieuses",
    difficulty: "debutant",
  },
];

async function run() {
  try {
    console.log("===== CONTRÔLE AVANT INSERTION - LOT 5 =====");

    if (questions.length !== 8) {
      throw new Error("Le lot doit contenir exactement 8 questions.");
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
        question.category !== "Connaissances religieuses" ||
        question.difficulty !== "debutant"
      ) {
        throw new Error(`Question invalide à la position ${index + 1}`);
      }

      const normalized = question.question.trim().toLowerCase();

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
      console.log(
        "Pour insérer : node scripts/seedQuizQuestionsBatch5.js --apply"
      );
      return;
    }

    const inserted = await QuizQuestion.insertMany(newQuestions);

    console.log(`${inserted.length} questions insérées avec succès.`);

    const total = await QuizQuestion.countDocuments({
      active: true,
      difficulty: "debutant",
      category: "Connaissances religieuses",
    });

    console.log(`Total Connaissances religieuses débutant : ${total}`);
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
