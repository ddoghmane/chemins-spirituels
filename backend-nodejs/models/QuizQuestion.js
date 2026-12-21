const mongoose = require("mongoose");

const quizQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
      trim: true,
    },
    options: {
      type: [String],
      required: true,
      validate: {
        validator: (options) =>
          Array.isArray(options) &&
          options.length === 4 &&
          options.every((option) => typeof option === "string" && option.trim()),
        message: "Une question doit contenir exactement quatre réponses.",
      },
    },
    correctAnswer: {
      type: Number,
      required: true,
      min: 0,
      max: 3,
    },
    explanation: {
      type: String,
      required: true,
      trim: true,
    },
    reference: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    difficulty: {
      type: String,
      required: true,
      enum: ["debutant", "intermediaire", "confirme"],
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
    collection: "quiz_questions",
  }
);

quizQuestionSchema.index({
  active: 1,
  difficulty: 1,
  category: 1,
});

module.exports =
  mongoose.models.QuizQuestion ||
  mongoose.model("QuizQuestion", quizQuestionSchema);
