
const express = require("express");
const mongoose = require("mongoose");

const Favorite = require("../models/Favorite");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

const collections = {
  imam: "imams",
  invocation: "invocations",
};

router.use(authMiddleware);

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

// GET /api/favorites
// Renvoie les favoris du compte connecté avec leurs données.
router.get("/", async (req, res) => {
  try {
    const favorites = await Favorite.find({
      userId: req.userId,
    }).sort({ createdAt: -1 });

    if (favorites.length === 0) {
      return res.json([]);
    }

    if (!mongoose.connection.db) {
      throw new Error("Connexion à la base de données indisponible.");
    }

    const idsByType = {
      imam: [],
      invocation: [],
    };

    for (const favorite of favorites) {
      const type = favorite.type;

      if (collections[type]) {
        idsByType[type].push(favorite.itemId);
      }
    }

    const [imams, invocations] = await Promise.all([
      idsByType.imam.length > 0
        ? mongoose.connection.db
            .collection(collections.imam)
            .find({
              _id: { $in: idsByType.imam },
            })
            .toArray()
        : [],

      idsByType.invocation.length > 0
        ? mongoose.connection.db
            .collection(collections.invocation)
            .find({
              _id: { $in: idsByType.invocation },
            })
            .toArray()
        : [],
    ]);

    const elementsById = new Map();

    for (const item of [...imams, ...invocations]) {
      elementsById.set(item._id.toString(), item);
    }

    const enrichedFavorites = favorites.map((favorite) => {
      const favoriteData =
        typeof favorite.toObject === "function"
          ? favorite.toObject()
          : favorite;

      const itemId = favorite.itemId.toString();

      return {
        ...favoriteData,
        item: elementsById.get(itemId) || null,
      };
    });

    return res.json(enrichedFavorites);
  } catch (error) {
    console.error("Erreur récupération favoris :", error);

    return res.status(500).json({
      message: "Impossible de récupérer les favoris.",
    });
  }
});

// POST /api/favorites
// Ajouter un favori au compte connecté.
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
      !/^[a-f\d]{24}$/i.test(itemId)
    ) {
      return res.status(400).json({
        message: "Identifiant de l'élément invalide.",
      });
    }

    const exists = await itemExists(type, itemId);

    if (!exists) {
      return res.status(404).json({
        message: "L'élément demandé n'existe pas.",
      });
    }

    const favorite = await Favorite.create({
      userId: req.userId,
      type,
      itemId: new mongoose.Types.ObjectId(itemId),
    });

    return res.status(201).json({
      message: "Favori ajouté avec succès.",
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

// DELETE /api/favorites/:id
// Supprimer uniquement un favori appartenant au compte connecté.
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^[a-f\d]{24}$/i.test(id)) {
      return res.status(400).json({
        message: "Identifiant du favori invalide.",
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

    return res.status(200).json({
      message: "Favori supprimé avec succès.",
    });
  } catch (error) {
    console.error("Erreur suppression favori :", error);

    return res.status(500).json({
      message: "Impossible de supprimer ce favori.",
    });
  }
});

module.exports = router;
