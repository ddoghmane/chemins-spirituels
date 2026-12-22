const mongoose = require("mongoose");

const quizAttemptSchema = new mongoose.Schema(
  {
    sessionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "QuizSession",
      required: true,
      unique: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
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
    totalQuestions: {
      type: Number,
      required: true,
      default: 10,
      min: 10,
      max: 10,
    },
    correctAnswers: {
      type: Number,
      required: true,
      min: 0,
      max: 10,
    },
    score: {
      type: Number,
      required: true,
      min: 0,
      max: 10,
    },
    completedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    collection: "quiz_attempts",
  }
);

quizAttemptSchema.index(
  { userId: 1, completedAt: -1 }
);

module.exports =
  mongoose.models.QuizAttempt ||
  mongoose.model("QuizAttempt", quizAttemptSchema);
