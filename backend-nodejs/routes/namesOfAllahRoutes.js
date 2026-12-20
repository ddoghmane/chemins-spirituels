const express = require("express");
const NameOfAllah = require("../models/NameOfAllah");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const noms = await NameOfAllah.find()
      .select("-__v")
      .sort({ numero: 1 })
      .lean();

    return res.status(200).json({
      success: true,
      total: noms.length,
      data: noms,
    });
  } catch (error) {
    console.error("Erreur récupération des noms d'Allah :", error);

    return res.status(500).json({
      success: false,
      message: "Impossible de récupérer les noms d'Allah.",
    });
  }
});

router.get("/:numero", async (req, res) => {
  try {
    const numero = Number(req.params.numero);

    if (!Number.isInteger(numero) || numero < 1 || numero > 99) {
      return res.status(400).json({
        success: false,
        message: "Le numéro doit être compris entre 1 et 99.",
      });
    }

    const nom = await NameOfAllah.findOne({ numero })
      .select("-__v")
      .lean();

    if (!nom) {
      return res.status(404).json({
        success: false,
        message: "Ce nom n'a pas encore été enregistré.",
      });
    }

    return res.status(200).json({
      success: true,
      data: nom,
    });
  } catch (error) {
    console.error("Erreur récupération du nom d'Allah :", error);

    return res.status(500).json({
      success: false,
      message: "Impossible de récupérer ce nom.",
    });
  }
});

module.exports = router;
