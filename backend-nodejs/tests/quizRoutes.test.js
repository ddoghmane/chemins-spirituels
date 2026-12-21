const { describe, test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const mongoose = require("mongoose");

const QuizQuestion = require("../models/QuizQuestion");
const QuizSession = require("../models/QuizSession");
const QuizAttempt = require("../models/QuizAttempt");
const quizRoutes = require("../routes/quizRoutes");

const USER_ID = "507f1f77bcf86cd799439011";

let server;
let baseUrl;

let originalQuestionFind;
let originalQuestionFindById;
let originalSessionCreate;
let originalSessionFindById;

let questions;
let createdSession;
let activeSession;
let currentQuestion;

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

describe("Routes du quiz", () => {
  before(async () => {
    originalQuestionFind = QuizQuestion.find;
    originalQuestionFindById = QuizQuestion.findById;
    originalSessionCreate = QuizSession.create;
    originalSessionFindById = QuizSession.findById;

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

    QuizSession.create = async (data) => {
      createdSession = data;

      return {
        _id: new mongoose.Types.ObjectId(),
        ...data,
      };
    };

    const app = createApp();

    await new Promise((resolve) => {
      server = app.listen(0, "127.0.0.1", resolve);
    });

    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  after(async () => {
    QuizQuestion.find = originalQuestionFind;
    QuizQuestion.findById = originalQuestionFindById;
    QuizSession.create = originalSessionCreate;
    QuizSession.findById = originalSessionFindById;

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

    for (const question of data.questions) {
      assert.equal(question.options.length, 4);
      assert.equal("correctAnswer" in question, false);
      assert.equal("explanation" in question, false);
    }

    assert.equal(createdSession.questionIds.length, 10);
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
      questionIds: [questionId],
      currentIndex: 0,
      answers: [],
      status: "in_progress",
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
      save: async function () {
        return this;
      },
    };

    QuizSession.findById = async () => activeSession;

    QuizQuestion.findById = () => ({
      lean: async () => currentQuestion,
    });

    const response = await request(
      `/api/quiz/${sessionId}/answer`,
      {
        method: "POST",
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
    assert.equal(activeSession.status, "completed");
  });

  test("refuse une réponse qui ne correspond pas à la question actuelle", async () => {
    const sessionId = new mongoose.Types.ObjectId();
    const expectedQuestionId = new mongoose.Types.ObjectId();
    const wrongQuestionId = new mongoose.Types.ObjectId();

    activeSession = {
      _id: sessionId,
      questionIds: [expectedQuestionId],
      currentIndex: 0,
      answers: [],
      status: "in_progress",
      expiresAt: new Date(Date.now() + 60 * 60 * 1000),
      save: async function () {
        return this;
      },
    };

    QuizSession.findById = async () => activeSession;

    const response = await request(
      `/api/quiz/${sessionId}/answer`,
      {
        method: "POST",
        body: JSON.stringify({
          questionId: wrongQuestionId.toString(),
          selectedAnswer: 0,
        }),
      }
    );

    assert.equal(response.status, 409);
  });
});
