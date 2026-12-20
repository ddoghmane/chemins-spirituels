const mongoose = require("mongoose");

const nameOfAllahSchema = new mongoose.Schema(
  {
    numero: {
      type: Number,
      required: true,
      min: 1,
      max: 99,
    },

    arabe: {
      type: String,
      required: true,
      trim: true,
    },

    translitteration: {
      type: String,
      required: true,
      trim: true,
    },

    nomFrancais: {
      type: String,
      required: true,
      trim: true,
    },

    signification: {
      type: String,
      required: true,
      trim: true,
    },

    explication: {
      type: String,
      required: true,
      trim: true,
    },

    source: {
      type: {
        type: String,
        enum: ["Coran", "Sounna"],
        required: true,
      },
      reference: {
        type: String,
        required: true,
        trim: true,
      },
    },

    selectionSource: {
      type: String,
      default: "Sélection attribuée à Ibn Uthaymin",
      trim: true,
    },
  },
  {
    timestamps: true,
    collection: "noms_allah",
  }
);

nameOfAllahSchema.index({ numero: 1 }, { unique: true });

nameOfAllahSchema.index({
  nomFrancais: "text",
  translitteration: "text",
  signification: "text",
});

module.exports = mongoose.model("NameOfAllah", nameOfAllahSchema);
