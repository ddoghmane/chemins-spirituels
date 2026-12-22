const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const QuizQuestion = require("../models/QuizQuestion");

const questions = [
  {
    question: "Quelle invocation coranique demande à Allah de nous accorder une bonne part ici-bas et dans l'au-delà ?",
    options: [
      "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar",
      "Rabbi zidni ilma",
      "Hasbiyallahu la ilaha illa Huwa",
      "La hawla wa la quwwata illa billah",
    ],
    correctAnswer: 0,
    explanation: "Cette invocation demande le bien dans ce monde, dans l'au-delà et la protection contre le châtiment du Feu.",
    category: "Invocations",
    difficulty: "confirme",
    reference: "Coran, Al-Baqara 2:201",
  },
  {
    question: "Dans quelle situation le Coran rapporte-t-il l'invocation « Rabbi zidni ilma » ?",
    options: [
      "Pour demander une augmentation de connaissance",
      "Pour demander la richesse",
      "Pour demander la victoire au combat",
      "Pour demander un long voyage",
    ],
    correctAnswer: 0,
    explanation: "Allah demande au Prophète de dire : « Seigneur, accrois ma connaissance ».",
    category: "Invocations",
    difficulty: "confirme",
    reference: "Coran, Ta-Ha 20:114",
  },
  {
    question: "Quelle invocation prononcée par Moussa demande à Allah de faciliter sa mission et de dénouer sa langue ?",
    options: [
      "Rabbi inni zalamtu nafsi",
      "Rabbi-shrah li sadri wa yassir li amri",
      "La ilaha illa Anta subhanaka inni kuntu minaz-zalimin",
      "Rabbana afrigh alayna sabran",
    ],
    correctAnswer: 1,
    explanation: "Moussa demande à Allah de lui ouvrir la poitrine, de faciliter sa tâche et de délier sa langue.",
    category: "Invocations",
    difficulty: "confirme",
    reference: "Coran, Ta-Ha 20:25-28",
  },
  {
    question: "Quelle invocation est attribuée à Yunus lorsqu'il invoque Allah dans les ténèbres ?",
    options: [
      "Rabbi hab li min ladunka rahmah",
      "La ilaha illa Anta subhanaka inni kuntu minaz-zalimin",
      "Rabbana la tuzigh qulubana",
      "Rabbi inni massaniya d-durr",
    ],
    correctAnswer: 1,
    explanation: "Yunus reconnaît l'unicité et la perfection d'Allah et reconnaît avoir été parmi les injustes.",
    category: "Invocations",
    difficulty: "confirme",
    reference: "Coran, Al-Anbiya 21:87",
  },
  {
    question: "Quelle invocation demande à Allah de ne pas dévier nos cœurs après nous avoir guidés ?",
    options: [
      "Rabbana la tuzigh qulubana ba'da idh hadaytana",
      "Rabbi inni lima anzalta ilayya min khayrin faqir",
      "Allahumma inni as'aluka al-afiyah",
      "Rabbighfir li wa liwalidayya",
    ],
    correctAnswer: 0,
    explanation: "Cette invocation demande à Allah de préserver les croyants sur le chemin de la guidée et de leur accorder Sa miséricorde.",
    category: "Invocations",
    difficulty: "confirme",
    reference: "Coran, Al-Imran 3:8",
  },
  {
    question: "Quelle invocation demande à Allah de pardonner au croyant, à ses parents et à l'ensemble des croyants ?",
    options: [
      "Rabbi awzi'ni an ashkura ni'mataka",
      "Rabbana-ghfir li wa liwalidayya wa lil-mu'minina yawma yaqumul-hisab",
      "Rabbi inni a'udhu bika an as'alaka ma laysa li bihi ilm",
      "Rabbana atina fid-dunya hasanah",
    ],
    correctAnswer: 1,
    explanation: "Ibrahim demande le pardon pour lui-même, ses parents et les croyants au Jour du Jugement.",
    category: "Invocations",
    difficulty: "confirme",
    reference: "Coran, Ibrahim 14:41",
  },
];

async function run() {
  try {
    console.log("===== CONTRÔLE AVANT INSERTION - LOT 10 =====");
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
        category: "Invocations",
        difficulty: "confirme",
      });

      console.log(`${uniqueQuestions.length} questions insérées.`);
      console.log(`Total Invocations confirmé : ${total}`);
    } else {
      console.log("MODE SIMULATION : aucune insertion effectuée.");
      console.log("Pour insérer : node scripts/seedQuizQuestionsBatch10.js --apply");
    }
  } catch (error) {
    console.error("Erreur :", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

run();
