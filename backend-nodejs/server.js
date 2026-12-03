
require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const favoriteRoutes = require("./routes/favoriteRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10kb" }));

// Connexion MongoDB
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connecté"))
  .catch((err) => console.error("❌ Erreur MongoDB :", err));

// Modèles existants
const Imam = mongoose.model(
  "Imam",
  new mongoose.Schema({}, { strict: false }),
  "imams"
);

const Invocation = mongoose.model(
  "Invocation",
  new mongoose.Schema({}, { strict: false }),
  "invocations"
);

// Accueil API
app.get("/", (req, res) => {
  res.json({
    message: "API Chemins Spirituels",
    status: "OK",
  });
});

// Authentification
app.use("/api/auth", authRoutes);
app.use("/api/favorites", favoriteRoutes);
// Liste des cheikhs
app.get("/api/imams", async (req, res) => {
  try {
    const data = await Imam.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Fiche d'un cheikh
app.get("/api/imams/:nom", async (req, res) => {
  try {
    const nom = decodeURIComponent(req.params.nom);
    const imam = await Imam.findOne({ nom });

    if (!imam) {
      return res.status(404).json({
        error: "Personnage introuvable",
      });
    }

    res.json(imam);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Toutes les invocations
app.get("/api/invocations", async (req, res) => {
  try {
    const data = await Invocation.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Invocations d'un cheikh
app.get("/api/invocations/sheikh/:nom", async (req, res) => {
  try {
    const nom = decodeURIComponent(req.params.nom);
    const data = await Invocation.find({ imam: nom });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Démarrage du serveur
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 API en ligne sur http://localhost:${PORT}`);
});
