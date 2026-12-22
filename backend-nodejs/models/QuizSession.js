const mongoose = require("mongoose");

const quizAnswerSchema = new mongoose.Schema(
  {
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
    selectedAnswer: {
      type: Number,
      required: true,
      min: 0,
      max: 3,
    },
    isCorrect: {
      type: Boolean,
      required: true,
    },
    answeredAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false }
);

const quizSessionSchema = new mongoose.Schema(
  {
    questionIds: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "QuizQuestion",
        },
      ],
      required: true,
      validate: {
        validator: (ids) => ids.length === 10,
        message: "Une partie doit contenir exactement dix questions.",
      },
    },
    sessionKeyHash: {
      type: String,
      required: true,
      select: false,
    },
    difficulty: {
      type: String,
      required: true,
      enum: ["debutant", "intermediaire", "confirme"],
    },
    category: {
      type: String,
      default: "Toutes",
      trim: true,
    },
    currentIndex: {
      type: Number,
      default: 0,
      min: 0,
      max: 10,
    },
    answers: {
      type: [quizAnswerSchema],
      default: [],
    },
    status: {
      type: String,
      enum: ["in_progress", "completed"],
      default: "in_progress",
    },
    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
    collection: "quiz_sessions",
  }
);

quizSessionSchema.index(
  { expiresAt: 1 },
  { expireAfterSeconds: 0 }
);

quizSessionSchema.index({
  status: 1,
  expiresAt: 1,
});

module.exports =
  mongoose.models.QuizSession ||
  mongoose.model("QuizSession", quizSessionSchema);
