require("dotenv").config();
const mongoose = require("mongoose");

const prophetes = [
  {
    nom: "Muhammad",
    surnom: "Le Messager d'Allah / Sceau des prophètes",
    naissance: "Vers 570 apr. J.-C., date traditionnelle",
    deces: "632 apr. J.-C.",
    pays: "Arabie, La Mecque et Médine",
    religion: "Islam",
    doctrine: "Monothéisme et transmission du Coran",
    idee_principale:
      "L'adoration du Dieu unique, la miséricorde, la justice, la fraternité et la responsabilité morale.",
    oeuvre_majeure:
      "Le Coran, révélé et transmis selon la tradition islamique.",
    biographie:
      "Muhammad est reconnu dans l'islam comme le dernier prophète et le messager de Dieu. Selon la tradition islamique, il est né à La Mecque vers 570 et a reçu les premières révélations coraniques à partir de l'âge de quarante ans. Son message appelle à l'adoration du Dieu unique, à la justice, à la solidarité, à la miséricorde et à la responsabilité individuelle. Il a transmis le message du Coran et a établi à Médine une communauté fondée sur la foi et des principes de solidarité. Le Coran le présente comme le Messager de Dieu et le sceau des prophètes (33:40)."
  },
  {
    nom: "Loth",
    surnom: "Lût",
    naissance: "",
    deces: "",
    pays: "Région du Levant, localisation traditionnelle",
    religion: "Judaïsme, christianisme et islam",
    doctrine: "Monothéisme et appel à la droiture",
    idee_principale:
      "La fidélité à Dieu, la droiture et le courage de transmettre un message malgré l'opposition.",
    oeuvre_majeure: "",
    biographie:
      "Loth, appelé Lût dans le Coran, est une figure prophétique des traditions biblique et islamique. Le Coran raconte sa mission auprès de son peuple et son appel à abandonner les actes condamnés dans son message. Son récit évoque également l'accueil de visiteurs envoyés par Dieu, l'opposition de son peuple et la délivrance de Loth et de ceux qui l'ont suivi. Plusieurs passages lui sont consacrés, notamment le Coran 7:80-84, 11:77-83 et 21:74. Les détails chronologiques et géographiques de sa vie ne sont pas établis avec certitude."
  },
  {
    nom: "Noé",
    surnom: "Nûh",
    naissance: "",
    deces: "",
    pays: "Ancien Proche-Orient, cadre traditionnel du récit",
    religion: "Judaïsme, christianisme et islam",
    doctrine: "Monothéisme et appel à la repentance",
    idee_principale:
      "La patience, la persévérance, la confiance en Dieu et l'appel à revenir vers Lui.",
    oeuvre_majeure: "",
    biographie:
      "Noé, appelé Nûh dans le Coran, est une figure prophétique majeure des traditions juive, chrétienne et islamique. Selon le récit coranique, il a appelé son peuple à adorer Dieu, à Le craindre et à abandonner ses fautes. Malgré une longue période de prédication et le rejet rencontré, il a persévéré dans sa mission. Le récit du déluge et de l'arche occupe une place importante dans les traditions religieuses. Le Coran lui consacre notamment la sourate 71, intitulée Nûh. Les dates de sa vie ne sont pas historiquement établies."
  }
];

function normaliser(texte) {
  return String(texte || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

const variantes = {
  Muhammad: ["Muhammad", "Mohamed", "Muhammed", "Mahomet"],
  Loth: ["Loth", "Lot", "Lut", "Lût"],
  Noé: ["Noé", "Noe", "Noah", "Nuh", "Nûh"]
};

async function main() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI absent du fichier .env");
  }

  await mongoose.connect(process.env.MONGODB_URI);

  const collection = mongoose.connection.db.collection("imams");
  const existants = await collection.find({}).toArray();
  const ajouts = [];

  console.log("===== VÉRIFICATION DES DOUBLONS =====");

  for (const prophete of prophetes) {
    const nomsPossibles = variantes[prophete.nom].map(normaliser);

    const dejaPresent = existants.find((personne) => {
      const nom = normaliser(personne.nom);
      const surnom = normaliser(personne.surnom);

      return nomsPossibles.includes(nom) ||
        nomsPossibles.includes(surnom);
    });

    if (dejaPresent) {
      console.log(
        `IGNORÉ : ${prophete.nom} existe déjà sous "${dejaPresent.nom}".`
      );
    } else {
      console.log(`À AJOUTER : ${prophete.nom}`);
      ajouts.push(prophete);
    }
  }

  console.log("\n===== BILAN =====");
  console.log("Personnalités actuellement :", existants.length);
  console.log("Nouvelles fiches :", ajouts.length);

  if (ajouts.length === 0) {
    console.log("Aucune insertion nécessaire.");
    return;
  }

  if (!process.argv.includes("--insert")) {
    console.log("\nMODE VÉRIFICATION : aucune donnée modifiée.");
    console.log("Pour confirmer l'insertion :");
    console.log("node scripts/seedProphetes.js --insert");
    return;
  }

  const resultat = await collection.insertMany(ajouts);

  console.log("\n===== INSERTION TERMINÉE =====");
  console.log("Fiches insérées :", resultat.insertedCount);
  console.log(
    "Total de personnalités :",
    await collection.countDocuments()
  );
}

main()
  .catch((error) => {
    console.error("Erreur :", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
