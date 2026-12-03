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

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB connecté"))
  .catch((err) => console.error("❌ Erreur MongoDB :", err));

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

app.get("/", (req, res) => {
  res.json({
    message: "API Chemins Spirituels",
    status: "OK",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/favorites", favoriteRoutes);

// GET /api/imams
app.get("/api/imams", async (req, res) => {
  try {
    const data = await Imam.find();
    return res.json(data);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// GET /api/imams/:nom
app.get("/api/imams/:nom", async (req, res) => {
  try {
    const nom = decodeURIComponent(req.params.nom);
    const imam = await Imam.findOne({ nom });

    if (!imam) {
      return res.status(404).json({
        error: "Personnage introuvable",
      });
    }

    return res.json(imam);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// GET /api/invocation-du-jour
// Tous les utilisateurs reçoivent la même invocation chaque jour.
// La sélection utilise uniquement les invocations ayant un imam associé.
app.get("/api/invocation-du-jour", async (req, res) => {
  try {
    const parts = new Intl.DateTimeFormat("en", {
      timeZone: "Europe/Paris",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).formatToParts(new Date());

    const dateParts = {};

    for (const part of parts) {
      if (part.type !== "literal") {
        dateParts[part.type] = part.value;
      }
    }

    const date = `${dateParts.year}-${dateParts.month}-${dateParts.day}`;

    const year = Number(dateParts.year);
    const month = Number(dateParts.month);
    const day = Number(dateParts.day);

    const dayNumber = Math.floor(
      Date.UTC(year, month - 1, day) / 86400000
    );

    const filtre = {
      imam: {
        $exists: true,
        $nin: [null, ""],
      },
    };

    const count = await Invocation.countDocuments(filtre);

    if (count === 0) {
      return res.status(404).json({
        message: "Aucune invocation avec attribution disponible.",
      });
    }

    const index = ((dayNumber % count) + count) % count;

    const invocation = await Invocation.findOne(filtre)
      .sort({ _id: 1 })
      .skip(index)
      .lean();

    if (!invocation) {
      return res.status(404).json({
        message: "Invocation du jour introuvable.",
      });
    }

    return res.json({
      date,
      invocation,
    });
  } catch (err) {
    console.error("Erreur invocation du jour :", err);

    return res.status(500).json({
      message: "Impossible de récupérer l'invocation du jour.",
    });
  }
});

// GET /api/invocations
app.get("/api/invocations", async (req, res) => {
  try {
    const data = await Invocation.find();
    return res.json(data);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// GET /api/invocations/sheikh/:nom
app.get("/api/invocations/sheikh/:nom", async (req, res) => {
  try {
    const nom = decodeURIComponent(req.params.nom);
    const data = await Invocation.find({ imam: nom });

    return res.json(data);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 API en ligne sur http://localhost:${PORT}`);
});
