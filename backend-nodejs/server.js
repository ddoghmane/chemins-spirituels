
require("dotenv").config();

const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 3000;

async function startServer() {
  if (!process.env.MONGODB_URI) {
    throw new Error("La variable MONGODB_URI est absente.");
  }

  if (!process.env.JWT_SECRET) {
    throw new Error("La variable JWT_SECRET est absente.");
  }

  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000,
  });

  console.log("✅ MongoDB connecté");

  const server = app.listen(PORT, () => {
    console.log(`🚀 API en ligne sur http://localhost:${PORT}`);
  });

  // Arrêt propre du serveur.
  async function shutdown(signal) {
    console.log(`\n${signal} reçu. Arrêt du serveur...`);

    server.close(async (error) => {
      if (error) {
        console.error("Erreur arrêt serveur :", error);
      }

      try {
        await mongoose.disconnect();
        console.log("✅ MongoDB déconnecté");
        process.exit(error ? 1 : 0);
      } catch (err) {
        console.error("Erreur déconnexion MongoDB :", err);
        process.exit(1);
      }
    });
  }

  process.once("SIGINT", () => shutdown("SIGINT"));
  process.once("SIGTERM", () => shutdown("SIGTERM"));
}

startServer().catch((err) => {
  console.error("❌ Impossible de démarrer l'API :", err);
  process.exit(1);
});
