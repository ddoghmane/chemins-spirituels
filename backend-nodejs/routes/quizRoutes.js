const express = require("express");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");

const QuizQuestion = require("../models/QuizQuestion");
const QuizSession = require("../models/QuizSession");
const QuizAttempt = require("../models/QuizAttempt");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const DIFFICULTIES = ["debutant", "intermediaire", "confirme"];
const QUESTIONS_PER_GAME = 10;

function melanger(tableau) {
  const resultat = [...tableau];

  for (let i = resultat.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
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

function getOptionalUserId(req, res) {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return null;
  }

  const match = authorization.match(/^Bearer\s+(\S+)$/);

  if (!match) {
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
  } catch (error) {
    res.status(401).json({
      message: "Session utilisateur invalide ou expirée.",
    });
    return undefined;
  }
}

// Démarrer une partie accessible sans compte.
router.post("/start", async (req, res) => {
  try {
    const { difficulty, category = "Toutes" } = req.body;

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

    const filtre = {
      active: true,
      difficulty,
    };

    if (category.trim() !== "Toutes") {
      filtre.category = category.trim();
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

    const session = await QuizSession.create({
      questionIds: selection.map((question) => question._id),
      difficulty,
      category: category.trim(),
      currentIndex: 0,
      answers: [],
      status: "in_progress",
      expiresAt: new Date(Date.now() + 2 * 60 * 60 * 1000),
    });

    return res.status(201).json({
      sessionId: session._id,
      difficulty,
      category: category.trim(),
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

// Vérifier une réponse et afficher immédiatement la correction.
router.post("/:sessionId/answer", async (req, res) => {
  try {
    const { sessionId } = req.params;
    const { questionId, selectedAnswer } = req.body;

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

    const session = await QuizSession.findById(sessionId);

    if (!session) {
      return res.status(404).json({
        message: "Session de quiz introuvable.",
      });
    }

    if (session.status !== "in_progress") {
      return res.status(409).json({
        message: "Cette partie est déjà terminée.",
      });
    }

    if (session.expiresAt <= new Date()) {
      return res.status(410).json({
        message: "Cette partie a expiré. Démarre une nouvelle partie.",
      });
    }

    if (session.currentIndex >= session.questionIds.length) {
      return res.status(409).json({
        message: "Toutes les questions ont déjà été répondues.",
      });
    }

    const expectedQuestionId = session.questionIds[
      session.currentIndex
    ].toString();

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

    session.answers.push({
      questionId: question._id,
      selectedAnswer,
      isCorrect,
    });

    session.currentIndex += 1;

    if (session.currentIndex >= session.questionIds.length) {
      session.status = "completed";
    }

    await session.save();

    return res.json({
      isCorrect,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
      reference: question.reference,
      currentQuestion: session.currentIndex,
      totalQuestions: session.questionIds.length,
      completed: session.status === "completed",
      correctAnswers: session.answers.filter(
        (answer) => answer.isCorrect
      ).length,
    });
  } catch (error) {
    console.error("Erreur réponse quiz :", error);

    return res.status(500).json({
      message: "Impossible de vérifier cette réponse.",
    });
  }
});

// Terminer une partie et enregistrer le score si l'utilisateur est connecté.
router.post("/:sessionId/finish", async (req, res) => {
  try {
    const { sessionId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(sessionId)) {
      return res.status(400).json({
        message: "Identifiant de session invalide.",
      });
    }

    const session = await QuizSession.findById(sessionId);

    if (!session) {
      return res.status(404).json({
        message: "Session de quiz introuvable.",
      });
    }

    if (session.status !== "completed") {
      return res.status(409).json({
        message: "Réponds aux dix questions avant de terminer.",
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
      await QuizAttempt.create({
        userId,
        difficulty: session.difficulty,
        category: session.category,
        totalQuestions: session.questionIds.length,
        correctAnswers,
        score: correctAnswers,
      });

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
