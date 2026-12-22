
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");

const favoriteRoutes = require("./routes/favoriteRoutes");
const authRoutes = require("./routes/authRoutes");
const namesOfAllahRoutes = require("./routes/namesOfAllahRoutes");
const quizRoutes = require("./routes/quizRoutes");

const app = express();

// Configuration CORS pour le développement local.
const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:8080",
  "http://127.0.0.1:8080",
];

const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(null, false);
  },
  methods: ["GET", "POST", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "X-Quiz-Session-Key",
  ],
};

app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json({ limit: "10kb" }));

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

// Normalisation pour ignorer les majuscules et les accents.
function normalizeSearchText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

// GET /api/search?q=patience
app.get("/api/search", async (req, res) => {
  try {
    const query = String(req.query.q ?? "").trim();

    if (query.length < 2) {
      return res.status(400).json({
        message: "La recherche doit contenir au moins 2 caractères.",
      });
    }

    if (query.length > 100) {
      return res.status(400).json({
        message: "La recherche ne peut pas dépasser 100 caractères.",
      });
    }

    const normalizedQuery = normalizeSearchText(query);

    const [allImams, allInvocations] = await Promise.all([
      Imam.find().lean(),
      Invocation.find().lean(),
    ]);

    const imamFields = [
      "nom",
      "surnom",
      "pays",
      "doctrine",
      "religion",
      "idee_principale",
      "oeuvre_majeure",
      "biographie",
    ];

    const invocationFields = [
      "titre",
      "arabe",
      "phonetique",
      "phonétique",
      "phonetic",
      "francais",
      "traduction",
      "reference",
      "imam",
      "religion",
    ];

    function matchesSearch(item, fields) {
      return fields.some((field) => {
        const value = item[field];

        return (
          value != null &&
          normalizeSearchText(value).includes(normalizedQuery)
        );
      });
    }

    const imams = allImams
      .filter((imam) => matchesSearch(imam, imamFields))
      .slice(0, 20);

    const invocations = allInvocations
      .filter((invocation) =>
        matchesSearch(invocation, invocationFields)
      )
      .slice(0, 20);

    return res.json({
      query,
      total: imams.length + invocations.length,
      imams,
      invocations,
    });
  } catch (err) {
    console.error("Erreur recherche :", err);

    return res.status(500).json({
      message: "Impossible d'effectuer la recherche.",
    });
  }
});

// Route d'accueil.
app.get("/", (req, res) => {
  res.json({
    message: "API Chemins Spirituels",
    status: "OK",
  });
});

// Routes d'authentification, favoris et quiz.
app.use("/api/auth", authRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/quiz", quizRoutes);

// Route publique des 99 noms d'Allah.
app.use("/api/noms-allah", namesOfAllahRoutes);

// GET /api/imams
app.get("/api/imams", async (req, res) => {
  try {
    const data = await Imam.find();
    return res.json(data);
  } catch (err) {
    console.error("Erreur récupération imams :", err);
    return res.status(500).json({
      message: "Impossible de récupérer les personnalités.",
    });
  }
});

// GET /api/imams/:nom
app.get("/api/imams/:nom", async (req, res) => {
  try {
    const nom = req.params.nom;
    const imam = await Imam.findOne({ nom });

    if (!imam) {
      return res.status(404).json({
        error: "Personnage introuvable",
      });
    }

    return res.json(imam);
  } catch (err) {
    console.error("Erreur récupération imam :", err);
    return res.status(500).json({
      message: "Impossible de récupérer cette personnalité.",
    });
  }
});

// GET /api/invocation-du-jour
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
    console.error("Erreur récupération invocations :", err);
    return res.status(500).json({
      message: "Impossible de récupérer les invocations.",
    });
  }
});

// GET /api/invocations/sheikh/:nom
app.get("/api/invocations/sheikh/:nom", async (req, res) => {
  try {
    const nom = req.params.nom;
    const data = await Invocation.find({ imam: nom });

    return res.json(data);
  } catch (err) {
    console.error("Erreur récupération invocations du cheikh :", err);
    return res.status(500).json({
      message: "Impossible de récupérer les invocations du cheikh.",
    });
  }
});

module.exports = app;
