
print("\n========== BILAN GÉNÉRAL ==========");
print("Nombre de personnalités :", db.imams.countDocuments());
print("Nombre total d'invocations :", db.invocations.countDocuments());

print("\n========== BIOGRAPHIES ET INVOCATIONS ==========");

printjson(
  db.imams.aggregate([
    {
      $lookup: {
        from: "invocations",
        localField: "nom",
        foreignField: "imam",
        as: "invocations"
      }
    },
    {
      $project: {
        _id: 0,
        nom: 1,
        biographie_presente: {
          $gt: [{ $strLenCP: { $ifNull: ["$biographie", ""] } }, 0]
        },
        nombre_invocations: { $size: "$invocations" }
      }
    },
    { $sort: { nom: 1 } }
  ]).toArray()
);

print("\n========== BIOGRAPHIES MANQUANTES ==========");

printjson(
  db.imams.find(
    {
      $or: [
        { biographie: { $exists: false } },
        { biographie: "" },
        { biographie: null }
      ]
    },
    { _id: 0, nom: 1 }
  ).toArray()
);

print("\n========== INVOCATIONS NON ATTRIBUÉES ==========");

print("Nombre :", db.invocations.countDocuments({
  $or: [
    { imam: null },
    { imam: { $exists: false } },
    { imam: "" }
  ]
}));

print("\n========== INVOCATIONS AVEC PERSONNALITÉ INCONNUE ==========");

const noms = db.imams.distinct("nom");

printjson(
  db.invocations.aggregate([
    {
      $match: {
        imam: { $nin: [...noms, null, ""] }
      }
    },
    {
      $group: {
        _id: "$imam",
        nombre: { $sum: 1 }
      }
    }
  ]).toArray()
);

print("\n========== FIN DE LA VÉRIFICATION ==========");
