
const express = require("express");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const crypto = require("crypto");

const QuizQuestion = require("../models/QuizQuestion");
const QuizSession = require("../models/QuizSession");
const QuizAttempt = require("../models/QuizAttempt");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const DIFFICULTIES = ["debutant", "intermediaire", "confirme"];
const QUESTIONS_PER_GAME = 10;
const SESSION_DURATION_MS = 2 * 60 * 60 * 1000;

function melanger(tableau) {
  const resultat = [...tableau];

  for (let i = resultat.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [resultat[i], resultat[j]] = [resultat[j], resultat[i]];
  }

  return resultat;
}

function questionPublique(question) {
  return {
    id: question._id,
    question: question.question,
    options: question.options,
    category: question.category,
    difficulty: question.difficulty,
  };
}

function hashSessionKey(key) {
  return crypto.createHash("sha256").update(key).digest("hex");
}

function verifierCleSession(session, req, res) {
  const key = req.get("X-Quiz-Session-Key");

  if (typeof key !== "string" || key.length < 32 || key.length > 200) {
    res.status(401).json({
      message: "Clé de session manquante ou invalide.",
    });
    return false;
  }

  const storedHash = session.sessionKeyHash;

  if (typeof storedHash !== "string" || storedHash.length !== 64) {
    res.status(401).json({
      message: "Clé de session invalide.",
    });
    return false;
  }

  const receivedHash = hashSessionKey(key);
  const storedBuffer = Buffer.from(storedHash, "hex");
  const receivedBuffer = Buffer.from(receivedHash, "hex");

  if (
    storedBuffer.length !== receivedBuffer.length ||
    !crypto.timingSafeEqual(storedBuffer, receivedBuffer)
  ) {
    res.status(401).json({
      message: "Cette clé ne correspond pas à la session.",
    });
    return false;
  }

  return true;
}

function getOptionalUserId(req, res) {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return null;
  }

  const match = authorization.match(/^Bearer\s+(\S+)$/);

  if (!match || !process.env.JWT_SECRET) {
    res.status(401).json({
      message: "Authentification invalide.",
    });
    return undefined;
  }

  try {
    const decoded = jwt.verify(
      match[1],
      process.env.JWT_SECRET,
      { algorithms: ["HS256"] }
    );

    if (
      typeof decoded.sub !== "string" ||
      !mongoose.Types.ObjectId.isValid(decoded.sub)
    ) {
      res.status(401).json({
        message: "Jeton d'authentification invalide.",
      });
      return undefined;
    }

    return decoded.sub;
  } catch {
    res.status(401).json({
      message: "Session utilisateur invalide ou expirée.",
    });
    return undefined;
  }
}

// Récupérer les catégories disponibles pour un niveau.
router.get("/categories", async (req, res) => {
  try {
    const { difficulty } = req.query;

    if (!DIFFICULTIES.includes(difficulty)) {
      return res.status(400).json({
        message: "Niveau de difficulté invalide.",
      });
    }

    const filtre = {
      active: true,
      difficulty,
    };

    const [totalQuestions, categoriesDisponibles] = await Promise.all([
      QuizQuestion.countDocuments(filtre),

      QuizQuestion.aggregate([
        {
          $match: {
            ...filtre,
            category: {
              $type: "string",
              $ne: "",
            },
          },
        },
        {
          $group: {
            _id: "$category",
            questionCount: { $sum: 1 },
          },
        },
        {
          $match: {
            questionCount: {
              $gte: QUESTIONS_PER_GAME,
            },
          },
        },
        {
          $sort: {
            _id: 1,
          },
        },
      ]),
    ]);

    const categories = [];

    if (totalQuestions >= QUESTIONS_PER_GAME) {
      categories.push({
        name: "Toutes",
        questionCount: totalQuestions,
      });
    }

    for (const categorie of categoriesDisponibles) {
      categories.push({
        name: categorie._id,
        questionCount: categorie.questionCount,
      });
    }

    return res.json({
      difficulty,
      categories,
    });
  } catch (error) {
    console.error("Erreur récupération catégories quiz :", error);

    return res.status(500).json({
      message: "Impossible de récupérer les catégories du quiz.",
    });
  }
});

// Démarrer une partie accessible sans compte.
router.post("/start", async (req, res) => {
  try {
    const { difficulty, category = "Toutes" } = req.body ?? {};

    if (!DIFFICULTIES.includes(difficulty)) {
      return res.status(400).json({
        message: "Niveau de difficulté invalide.",
      });
    }

    if (
      typeof category !== "string" ||
      category.trim().length === 0 ||
      category.trim().length > 100
    ) {
      return res.status(400).json({
        message: "Catégorie invalide.",
      });
    }

    const categorie = category.trim();
    const filtre = { active: true, difficulty };

    if (categorie !== "Toutes") {
      filtre.category = categorie;
    }

    const questionsDisponibles = await QuizQuestion.find(filtre).lean();

    if (questionsDisponibles.length < QUESTIONS_PER_GAME) {
      return res.status(400).json({
        message:
          "Il n'y a pas encore assez de questions pour ce niveau et cette catégorie.",
      });
    }

    const selection = melanger(questionsDisponibles).slice(
      0,
      QUESTIONS_PER_GAME
    );

    const sessionKey = crypto.randomBytes(32).toString("hex");

    const session = await QuizSession.create({
      questionIds: selection.map((question) => question._id),
      sessionKeyHash: hashSessionKey(sessionKey),
      difficulty,
      category: categorie,
      currentIndex: 0,
      answers: [],
      status: "in_progress",
      expiresAt: new Date(Date.now() + SESSION_DURATION_MS),
    });

    return res.status(201).json({
      sessionId: session._id,
      sessionKey,
      difficulty,
      category: categorie,
      totalQuestions: QUESTIONS_PER_GAME,
      questions: selection.map(questionPublique),
    });
  } catch (error) {
    console.error("Erreur démarrage quiz :", error);

    return res.status(500).json({
      message: "Impossible de démarrer le quiz.",
    });
  }
});

// Vérifier une réponse et enregistrer sa correction immédiatement.
router.post("/:sessionId/answer", async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { questionId, selectedAnswer } = req.body ?? {};

    if (!mongoose.Types.ObjectId.isValid(sessionId)) {
      return res.status(400).json({
        message: "Identifiant de session invalide.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(questionId)) {
      return res.status(400).json({
        message: "Identifiant de question invalide.",
      });
    }

    if (
      !Number.isInteger(selectedAnswer) ||
      selectedAnswer < 0 ||
      selectedAnswer > 3
    ) {
      return res.status(400).json({
        message: "Réponse sélectionnée invalide.",
      });
    }

    const session = await QuizSession.findById(sessionId).select(
      "+sessionKeyHash"
    );

    if (!session) {
      return res.status(404).json({
        message: "Session de quiz introuvable.",
      });
    }

    if (!verifierCleSession(session, req, res)) {
      return;
    }

    if (session.status !== "in_progress") {
      return res.status(409).json({
        message: "Cette partie est déjà terminée.",
      });
    }

    const now = new Date();

    if (session.expiresAt <= now) {
      return res.status(410).json({
        message: "Cette partie a expiré. Démarre une nouvelle partie.",
      });
    }

    const index = session.currentIndex;

    if (
      index >= session.questionIds.length ||
      session.answers.length !== index
    ) {
      return res.status(409).json({
        message: "Progression de partie invalide.",
      });
    }

    const expectedQuestionId = session.questionIds[index].toString();

    if (questionId !== expectedQuestionId) {
      return res.status(409).json({
        message: "Cette question ne correspond pas à l'étape actuelle.",
      });
    }

    const question = await QuizQuestion.findById(questionId).lean();

    if (!question || !question.active) {
      return res.status(404).json({
        message: "Question indisponible.",
      });
    }

    const isCorrect = selectedAnswer === question.correctAnswer;
    const nextIndex = index + 1;
    const completed = nextIndex === session.questionIds.length;

    const update = {
      $push: {
        answers: {
          questionId: question._id,
          selectedAnswer,
          isCorrect,
          answeredAt: now,
        },
      },
      $inc: { currentIndex: 1 },
    };

    if (completed) {
      update.$set = { status: "completed" };
    }

    const result = await QuizSession.updateOne(
      {
        _id: session._id,
        sessionKeyHash: hashSessionKey(req.get("X-Quiz-Session-Key")),
        status: "in_progress",
        currentIndex: index,
        expiresAt: { $gt: now },
        [`questionIds.${index}`]: question._id,
      },
      update
    );

    if (result.modifiedCount !== 1) {
      return res.status(409).json({
        message:
          "Cette réponse a déjà été enregistrée ou la partie a changé. Actualise la partie.",
      });
    }

    const correctAnswers =
      session.answers.filter((answer) => answer.isCorrect).length +
      (isCorrect ? 1 : 0);

    return res.json({
      isCorrect,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
      reference: question.reference,
      currentQuestion: nextIndex,
      totalQuestions: session.questionIds.length,
      completed,
      correctAnswers,
    });
  } catch (error) {
    console.error("Erreur réponse quiz :", error);

    return res.status(500).json({
      message: "Impossible de vérifier cette réponse.",
    });
  }
});

// Terminer une partie et enregistrer au maximum un score par session.
router.post("/:sessionId/finish", async (req, res) => {
  try {
    const { sessionId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(sessionId)) {
      return res.status(400).json({
        message: "Identifiant de session invalide.",
      });
    }

    const session = await QuizSession.findById(sessionId).select(
      "+sessionKeyHash"
    );

    if (!session) {
      return res.status(404).json({
        message: "Session de quiz introuvable.",
      });
    }

    if (!verifierCleSession(session, req, res)) {
      return;
    }

    if (session.status !== "completed") {
      return res.status(409).json({
        message: "Réponds aux dix questions avant de terminer.",
      });
    }

    if (session.answers.length !== session.questionIds.length) {
      return res.status(409).json({
        message: "Les réponses de cette partie sont incomplètes.",
      });
    }

    const correctAnswers = session.answers.filter(
      (answer) => answer.isCorrect
    ).length;

    const userId = getOptionalUserId(req, res);

    if (userId === undefined) {
      return;
    }

    let saved = false;

    if (userId) {
      const attemptData = {
        sessionId: session._id,
        userId,
        difficulty: session.difficulty,
        category: session.category,
        totalQuestions: session.questionIds.length,
        correctAnswers,
        score: correctAnswers,
      };

      let attempt;

      try {
        attempt = await QuizAttempt.findOneAndUpdate(
          { sessionId: session._id },
          { $setOnInsert: attemptData },
          {
            upsert: true,
            new: true,
            setDefaultsOnInsert: true,
          }
        );
      } catch (error) {
        if (error.code !== 11000) {
          throw error;
        }

        attempt = await QuizAttempt.findOne({
          sessionId: session._id,
        });
      }

      if (!attempt) {
        throw new Error("Impossible de confirmer l'enregistrement du score.");
      }

      // Une session déjà enregistrée appartient à son premier compte.
      if (attempt.userId.toString() !== userId) {
        return res.status(409).json({
          message: "Cette partie a déjà été sauvegardée sur un autre compte.",
          saved: false,
        });
      }

      saved = true;
    }

    return res.json({
      score: correctAnswers,
      totalQuestions: session.questionIds.length,
      correctAnswers,
      saved,
      message: saved
        ? "Ton score a été enregistré."
        : "Partie terminée. Connecte-toi pour sauvegarder tes scores.",
    });
  } catch (error) {
    console.error("Erreur fin quiz :", error);

    return res.status(500).json({
      message: "Impossible de terminer cette partie.",
    });
  }
});

// Historique personnel : compte obligatoire.
router.get("/history", authMiddleware, async (req, res) => {
  try {
    const attempts = await QuizAttempt.find({
      userId: req.userId,
    })
      .sort({ completedAt: -1 })
      .limit(50)
      .lean();

    return res.json({
      total: attempts.length,
      attempts,
    });
  } catch (error) {
    console.error("Erreur historique quiz :", error);

    return res.status(500).json({
      message: "Impossible de récupérer ton historique.",
    });
  }
});

module.exports = router;
