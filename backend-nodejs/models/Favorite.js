
const mongoose = require("mongoose");

const favoriteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    type: {
      type: String,
      enum: ["imam", "invocation"],
      required: true,
    },

    itemId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Un même élément ne peut être ajouté deux fois
// aux favoris du même utilisateur.
favoriteSchema.index(
  { userId: 1, type: 1, itemId: 1 },
  { unique: true }
);

module.exports = mongoose.model("Favorite", favoriteSchema, "favorites");
