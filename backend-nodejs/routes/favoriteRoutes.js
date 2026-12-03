
const express = require("express");
const mongoose = require("mongoose");

const Favorite = require("../models/Favorite");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Toutes les routes de favoris nécessitent une connexion.
router.use(authMiddleware);

// AFFICHER MES FAVORIS
router.get("/", async (req, res) => {
  try {
    const favorites = await Favorite.find({
      userId: req.userId,
    }).sort({ createdAt: -1 });

    return res.json(favorites);
  } catch (error) {
    console.error("Erreur récupération favoris :", error);

    return res.status(500).json({
      message: "Impossible de récupérer les favoris.",
    });
  }
});

// AJOUTER UN FAVORI
router.post("/", async (req, res) => {
  try {
    const { type, itemId } = req.body;

    if (!["imam", "invocation"].includes(type)) {
      return res.status(400).json({
        message: "Type de favori invalide.",
      });
    }

    if (!mongoose.Types.ObjectId.isValid(itemId)) {
      return res.status(400).json({
        message: "Identifiant invalide.",
      });
    }

    const favorite = await Favorite.create({
      userId: req.userId,
      type,
      itemId,
    });

    return res.status(201).json({
      message: "Favori ajouté.",
      favorite,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Cet élément est déjà dans tes favoris.",
      });
    }

    console.error("Erreur ajout favori :", error);

    return res.status(500).json({
      message: "Impossible d'ajouter ce favori.",
    });
  }
});

// SUPPRIMER UN FAVORI
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({
        message: "Identifiant invalide.",
      });
    }

    const favorite = await Favorite.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!favorite) {
      return res.status(404).json({
        message: "Favori introuvable.",
      });
    }

    return res.json({
      message: "Favori supprimé.",
    });
  } catch (error) {
    console.error("Erreur suppression favori :", error);

    return res.status(500).json({
      message: "Impossible de supprimer ce favori.",
    });
  }
});

module.exports = router;
