
const express = require("express");
const mongoose = require("mongoose");

const Favorite = require("../models/Favorite");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.use(authMiddleware);

// Correspondance entre le type et la collection MongoDB.
const collections = {
  imam: "imams",
  invocation: "invocations",
};

// Vérifier qu'un élément existe dans sa collection.
async function itemExists(type, itemId) {
  const collectionName = collections[type];

  if (!collectionName || !mongoose.connection.db) {
    return false;
  }

  const objectId = new mongoose.Types.ObjectId(itemId);

  const item = await mongoose.connection.db
    .collection(collectionName)
    .findOne(
      { _id: objectId },
      { projection: { _id: 1 } }
    );

  return item !== null;
}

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

    if (!Object.hasOwn(collections, type)) {
      return res.status(400).json({
        message: "Type de favori invalide.",
      });
    }

    if (
      typeof itemId !== "string" ||
      !/^[a-fA-F0-9]{24}$/.test(itemId)
    ) {
      return res.status(400).json({
        message: "Identifiant MongoDB invalide.",
      });
    }

    const exists = await itemExists(type, itemId);

    if (!exists) {
      return res.status(404).json({
        message: "Cet élément n'existe pas.",
      });
    }

    const favorite = await Favorite.create({
      userId: req.userId,
      type,
      itemId: new mongoose.Types.ObjectId(itemId),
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
    const { id } = req.params;

    if (!/^[a-fA-F0-9]{24}$/.test(id)) {
      return res.status(400).json({
        message: "Identifiant invalide.",
      });
    }

    const favorite = await Favorite.findOneAndDelete({
      _id: id,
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
