const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");
require("dotenv").config({
  path: path.join(__dirname, "../.env"),
});

const NameOfAllah = require("../models/NameOfAllah");

const dataPath = path.join(__dirname, "../data/nomsAllah.json");

async function seedNamesOfAllah() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI est absente du fichier .env");
    }

    const names = JSON.parse(fs.readFileSync(dataPath, "utf8"));

    if (!Array.isArray(names) || names.length !== 99) {
      throw new Error("Le fichier doit contenir exactement 99 noms.");
    }

    const numbers = names.map((name) => name.numero);

    if (new Set(numbers).size !== 99) {
      throw new Error("Des numéros sont présents plusieurs fois.");
    }

    for (const name of names) {
      await new NameOfAllah(name).validate();
    }

    await mongoose.connect(process.env.MONGODB_URI);

    console.log("Connexion MongoDB :", mongoose.connection.name);

    await NameOfAllah.init();

    const operations = names.map((name) => ({
      updateOne: {
        filter: { numero: name.numero },
        update: { $set: name },
        upsert: true,
      },
    }));

    const result = await NameOfAllah.bulkWrite(operations);

    console.log("\nImport terminé !");
    console.log("Noms présents dans le fichier :", names.length);
    console.log("Nouveaux noms ajoutés :", result.upsertedCount);
    console.log("Noms actualisés :", result.modifiedCount);
    console.log("Noms déjà présents :", result.matchedCount - result.modifiedCount);

    const total = await NameOfAllah.countDocuments();
    console.log("Total dans la collection :", total);
  } catch (error) {
    console.error("\nErreur pendant l'import :", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedNamesOfAllah();
