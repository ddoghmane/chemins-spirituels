
const { describe, test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const mongoose = require("mongoose");
const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const QuizQuestion = require("../models/QuizQuestion");
const QuizSession = require("../models/QuizSession");
const QuizAttempt = require("../models/QuizAttempt");
const quizRoutes = require("../routes/quizRoutes");

const USER_ID = "507f1f77bcf86cd799439011";
const SESSION_KEY = "a".repeat(64);

let server;
let baseUrl;

let originalQuestionFind;
let originalQuestionFindById;
let originalQuestionCountDocuments;
let originalQuestionAggregate;
let originalSessionCreate;
let originalSessionFindById;
let originalSessionUpdateOne;
let originalAttemptFindOneAndUpdate;
let originalJwtSecret;

let questions;
let createdSession;
let activeSession;
let currentQuestion;
let savedAttempts;

let categoryQuestionCount;
let availableCategories;

function hashSessionKey(key) {
  return crypto.createHash("sha256").update(key).digest("hex");
}

function createApp() {
  const app = express();
  app.use(express.json());
  app.use("/api/quiz", quizRoutes);
  return app;
}

async function request(path, options = {}) {
  return fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
}

function sessionHeaders() {
  return {
    "X-Quiz-Session-Key": SESSION_KEY,
  };
}

describe("Routes du quiz", () => {
  before(async () => {
    originalQuestionFind = QuizQuestion.find;
    originalQuestionFindById = QuizQuestion.findById;
    originalQuestionCountDocuments = QuizQuestion.countDocuments;
    originalQuestionAggregate = QuizQuestion.aggregate;
    originalSessionCreate = QuizSession.create;
    originalSessionFindById = QuizSession.findById;
    originalSessionUpdateOne = QuizSession.updateOne;
    originalAttemptFindOneAndUpdate = QuizAttempt.findOneAndUpdate;
    originalJwtSecret = process.env.JWT_SECRET;

    process.env.JWT_SECRET = "test-secret-quiz";

    questions = Array.from({ length: 10 }, (_, index) => ({
      _id: new mongoose.Types.ObjectId(),
      question: `Question ${index + 1}`,
      options: ["Réponse A", "Réponse B", "Réponse C", "Réponse D"],
      correctAnswer: 1,
      explanation: "Explication de test.",
      reference: "Référence de test.",
      category: "Prophètes",
      difficulty: "debutant",
      active: true,
    }));

    QuizQuestion.find = (filter) => {
      assert.equal(filter.active, true);
      assert.equal(filter.difficulty, "debutant");

      return {
        lean: async () => questions,
      };
    };

    categoryQuestionCount = 25;

    availableCategories = [
      {
        _id: "Histoire",
        questionCount: 12,
      },
      {
        _id: "Prophètes",
        questionCount: 13,
      },
    ];

    QuizQuestion.countDocuments = async (filter) => {
      assert.equal(filter.active, true);
      assert.equal(filter.difficulty, "debutant");

      return categoryQuestionCount;
    };

    QuizQuestion.aggregate = async (pipeline) => {
      assert.equal(pipeline[0].$match.active, true);
      assert.equal(pipeline[0].$match.difficulty, "debutant");
      assert.equal(
        pipeline[2].$match.questionCount.$gte,
        10
      );

      return availableCategories;
    };

    QuizSession.create = async (data) => {
      createdSession = data;

      return {
        _id: new mongoose.Types.ObjectId(),
        ...data,
      };
    };

    QuizSession.findById = () => ({
      select: async () => activeSession,
    });

    QuizSession.updateOne = async () => ({
      modifiedCount: 1,
    });

    QuizAttempt.findOneAndUpdate = async (filter, update) => {
      savedAttempts += 1;

      return {
        ...filter,
        ...update.$setOnInsert,
      };
    };

    savedAttempts = 0;

    const app = createApp();

    await new Promise((resolve) => {
      server = app.listen(0, "127.0.0.1", resolve);
    });

    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  after(async () => {
    QuizQuestion.find = originalQuestionFind;
    QuizQuestion.findById = originalQuestionFindById;
    QuizQuestion.countDocuments = originalQuestionCountDocuments;
    QuizQuestion.aggregate = originalQuestionAggregate;
    QuizSession.create = originalSessionCreate;
    QuizSession.findById = originalSessionFindById;
    QuizSession.updateOne = originalSessionUpdateOne;
    QuizAttempt.findOneAndUpdate = originalAttemptFindOneAndUpdate;

    if (originalJwtSecret === undefined) {
      delete process.env.JWT_SECRET;
    } else {
      process.env.JWT_SECRET = originalJwtSecret;
    }

    if (server) {
      await new Promise((resolve, reject) => {
        server.close((error) => {
          if (error) reject(error);
          else resolve();
        });
      });
    }
  });

  test("refuse un niveau de difficulté invalide", async () => {
    const response = await request("/api/quiz/start", {
      method: "POST",
      body: JSON.stringify({
        difficulty: "expert",
        category: "Toutes",
      }),
    });

    assert.equal(response.status, 400);
  });

  test("refuse un niveau invalide pour récupérer les catégories", async () => {
    const response = await request(
      "/api/quiz/categories?difficulty=expert"
    );

    assert.equal(response.status, 400);
  });

  test("récupère les catégories disponibles avec le nombre de questions", async () => {
    categoryQuestionCount = 25;

    availableCategories = [
      {
        _id: "Histoire",
        questionCount: 12,
      },
      {
        _id: "Prophètes",
        questionCount: 13,
      },
    ];

    const response = await request(
      "/api/quiz/categories?difficulty=debutant"
    );

    assert.equal(response.status, 200);

    const data = await response.json();

    assert.equal(data.difficulty, "debutant");
    assert.equal(data.categories.length, 3);

    assert.deepEqual(data.categories, [
      {
        name: "Toutes",
        questionCount: 25,
      },
      {
        name: "Histoire",
        questionCount: 12,
      },
      {
        name: "Prophètes",
        questionCount: 13,
      },
    ]);
  });

  test("ne propose aucune catégorie lorsqu'il y a moins de dix questions", async () => {
    categoryQuestionCount = 9;
    availableCategories = [];

    const response = await request(
      "/api/quiz/categories?difficulty=debutant"
    );

    assert.equal(response.status, 200);

    const data = await response.json();

    assert.equal(data.difficulty, "debutant");
    assert.deepEqual(data.categories, []);
  });

  test("démarre une partie de dix questions sans révéler les réponses", async () => {
    const response = await request("/api/quiz/start", {
      method: "POST",
      body: JSON.stringify({
        difficulty: "debutant",
        category: "Toutes",
      }),
    });

    assert.equal(response.status, 201);

    const data = await response.json();

    assert.equal(data.totalQuestions, 10);
    assert.equal(data.questions.length, 10);
    assert.ok(data.sessionId);
    assert.equal(data.sessionKey.length, 64);

    for (const question of data.questions) {
      assert.equal(question.options.length, 4);
      assert.equal("correctAnswer" in question, false);
      assert.equal("explanation" in question, false);
    }

    assert.equal(createdSession.questionIds.length, 10);
    assert.equal(
      createdSession.sessionKeyHash,
      hashSessionKey(data.sessionKey)
    );
  });

  test("refuse une réponse sans clé de session", async () => {
    const sessionId = new mongoose.Types.ObjectId();

    activeSession = {
      _id: sessionId,
      sessionKeyHash: hashSessionKey(SESSION_KEY),
      questionIds: [new mongoose.Types.ObjectId()],
      currentIndex: 0,
      answers: [],
      status: "in_progress",
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
    };

    const response = await request(
      `/api/quiz/${sessionId}/answer`,
      {
        method: "POST",
        body: JSON.stringify({
          questionId: activeSession.questionIds[0].toString(),
          selectedAnswer: 1,
        }),
      }
    );

    assert.equal(response.status, 401);
  });

  test("vérifie une réponse et renvoie la correction immédiatement", async () => {
    const sessionId = new mongoose.Types.ObjectId();
    const questionId = new mongoose.Types.ObjectId();

    currentQuestion = {
      _id: questionId,
      question: "Question de test",
      options: ["A", "B", "C", "D"],
      correctAnswer: 1,
      explanation: "Voici pourquoi la réponse B est correcte.",
      reference: "Référence de test.",
      active: true,
    };

    activeSession = {
      _id: sessionId,
      sessionKeyHash: hashSessionKey(SESSION_KEY),
      questionIds: [questionId],
      currentIndex: 0,
      answers: [],
      status: "in_progress",
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
    };

    QuizQuestion.findById = () => ({
      lean: async () => currentQuestion,
    });

    const response = await request(
      `/api/quiz/${sessionId}/answer`,
      {
        method: "POST",
        headers: sessionHeaders(),
        body: JSON.stringify({
          questionId: questionId.toString(),
          selectedAnswer: 1,
        }),
      }
    );

    assert.equal(response.status, 200);

    const data = await response.json();

    assert.equal(data.isCorrect, true);
    assert.equal(data.correctAnswer, 1);
    assert.equal(
      data.explanation,
      "Voici pourquoi la réponse B est correcte."
    );
    assert.equal(data.reference, "Référence de test.");
    assert.equal(data.completed, true);
    assert.equal(data.correctAnswers, 1);
  });

  test("refuse une réponse qui ne correspond pas à la question actuelle", async () => {
    const sessionId = new mongoose.Types.ObjectId();
    const expectedQuestionId = new mongoose.Types.ObjectId();
    const wrongQuestionId = new mongoose.Types.ObjectId();

    activeSession = {
      _id: sessionId,
      sessionKeyHash: hashSessionKey(SESSION_KEY),
      questionIds: [expectedQuestionId],
      currentIndex: 0,
      answers: [],
      status: "in_progress",
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
    };

    const response = await request(
      `/api/quiz/${sessionId}/answer`,
      {
        method: "POST",
        headers: sessionHeaders(),
        body: JSON.stringify({
          questionId: wrongQuestionId.toString(),
          selectedAnswer: 0,
        }),
      }
    );

    assert.equal(response.status, 409);
  });

  test("refuse une réponse déjà traitée par une autre requête", async () => {
    const sessionId = new mongoose.Types.ObjectId();
    const questionId = new mongoose.Types.ObjectId();

    activeSession = {
      _id: sessionId,
      sessionKeyHash: hashSessionKey(SESSION_KEY),
      questionIds: [questionId],
      currentIndex: 0,
      answers: [],
      status: "in_progress",
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
    };

    QuizQuestion.findById = () => ({
      lean: async () => ({
        _id: questionId,
        correctAnswer: 1,
        explanation: "Explication.",
        reference: "Référence.",
        active: true,
      }),
    });

    QuizSession.updateOne = async () => ({
      modifiedCount: 0,
    });

    const response = await request(
      `/api/quiz/${sessionId}/answer`,
      {
        method: "POST",
        headers: sessionHeaders(),
        body: JSON.stringify({
          questionId: questionId.toString(),
          selectedAnswer: 1,
        }),
      }
    );

    assert.equal(response.status, 409);

    QuizSession.updateOne = originalSessionUpdateOne;
  });

  test("enregistre le score une seule fois pour une session", async () => {
    const sessionId = new mongoose.Types.ObjectId();

    activeSession = {
      _id: sessionId,
      sessionKeyHash: hashSessionKey(SESSION_KEY),
      questionIds: Array.from(
        { length: 10 },
        () => new mongoose.Types.ObjectId()
      ),
      answers: Array.from({ length: 10 }, (_, index) => ({
        questionId: new mongoose.Types.ObjectId(),
        selectedAnswer: index % 4,
        isCorrect: index < 7,
      })),
      difficulty: "debutant",
      category: "Toutes",
      status: "completed",
    };

    const token = jwt.sign(
      { sub: USER_ID },
      process.env.JWT_SECRET,
      { algorithm: "HS256", expiresIn: "1h" }
    );

    const options = {
      method: "POST",
      headers: {
        ...sessionHeaders(),
        Authorization: `Bearer ${token}`,
      },
    };

    const firstResponse = await request(
      `/api/quiz/${sessionId}/finish`,
      options
    );

    const secondResponse = await request(
      `/api/quiz/${sessionId}/finish`,
      options
    );

    assert.equal(firstResponse.status, 200);
    assert.equal(secondResponse.status, 200);
    assert.equal(savedAttempts, 2);

    const firstData = await firstResponse.json();
    assert.equal(firstData.score, 7);
    assert.equal(firstData.saved, true);
  });
});
