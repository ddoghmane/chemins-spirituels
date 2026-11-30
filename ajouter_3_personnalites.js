
const personnes = [
  {
    nom: "Abd al-Malik ibn Marwan",
    surnom: "Cinquième calife omeyyade",
    naissance: "646, à Médine",
    deces: "705, à Damas",
    pays: "Califat omeyyade",
    doctrine: "Islam",
    idee_principale: "La consolidation de l'État, la justice et l'unité de la communauté.",
    oeuvre_majeure: "Réforme monétaire et arabisation de l'administration omeyyade",
    biographie: "Abd al-Malik ibn Marwan est le cinquième calife omeyyade. Il règne de 685 à 705, période durant laquelle il consolide le pouvoir omeyyade après une importante guerre civile. Il réforme l'administration, favorise l'utilisation de l'arabe dans les services de l'État et met en place une monnaie islamique. Son règne marque une étape majeure dans l'organisation du califat.",
    religion: "Islam",
    invocations: [
      ["La justice dans les responsabilités", "اللهم أعني على العدل وأداء الأمانة", "Allahumma ainni ala al-adl wa ada al-amanah", "Ô Allah, aide-moi à être juste et à assumer fidèlement mes responsabilités."],
      ["L'unité des cœurs", "اللهم اجمع القلوب على الخير وأصلح ذات البين", "Allahumma-jma al-quluba ala al-khayr wa aslih dhata al-bayn", "Ô Allah, rassemble les cœurs autour du bien et réconcilie ceux qui sont divisés."],
      ["La sagesse du pouvoir", "اللهم ارزقني الحكمة في القرار والرحمة في الحكم", "Allahumma-rzuqni al-hikmata fi al-qarar wa ar-rahmata fi al-hukm", "Ô Allah, accorde-moi la sagesse dans mes décisions et la miséricorde dans mes jugements."],
      ["La protection contre l'orgueil", "اللهم طهر قلبي من الكبر وحب السلطان", "Allahumma tahhir qalbi min al-kibr wa hubb as-sultan", "Ô Allah, purifie mon cœur de l'orgueil et de l'amour du pouvoir."],
      ["La bonne fin", "اللهم اجعل أعمالي خالصة واجعل عاقبتي خيرا", "Allahumma-jal a mali khalisatan wa-jal aqibati khayra", "Ô Allah, rends mes actions sincères et accorde-moi une bonne fin."]
    ]
  },
  {
    nom: "Raja ibn Haywa",
    surnom: "Raja ibn Haywa al-Kindi",
    naissance: "VIIe siècle, en Palestine",
    deces: "Vers 730",
    pays: "Palestine et Syrie",
    doctrine: "Islam",
    idee_principale: "La sagesse, le conseil, la piété et la responsabilité morale.",
    oeuvre_majeure: "Conseiller et juriste associé aux califes omeyyades",
    biographie: "Raja ibn Haywa al-Kindi est un savant et conseiller musulman de l'époque omeyyade, originaire de Palestine. Il est notamment associé aux règnes des califes Abd al-Malik ibn Marwan, Umar ibn Abd al-Aziz et Yazid II. Les récits historiques soulignent son rôle de conseiller et sa réputation de sagesse et de piété. Il aurait contribué à la désignation d'Umar ibn Abd al-Aziz comme successeur de Sulayman ibn Abd al-Malik.",
    religion: "Islam",
    invocations: [
      ["Le conseil sincère", "اللهم اجعل نصيحتي خالصة وقلبي رحيما", "Allahumma-jal nasihati khalisatan wa qalbi rahiman", "Ô Allah, rends mes conseils sincères et mon cœur miséricordieux."],
      ["La sagesse dans les paroles", "اللهم ألهمني القول الحكيم والصمت الجميل", "Allahumma alhimni al-qawl al-hakim wa as-samt al-jamil", "Ô Allah, inspire-moi la parole sage et le silence juste."],
      ["La fidélité à la vérité", "اللهم ثبتني على الحق ولو خالف هواي", "Allahumma thabbitni ala al-haqq wa law khalafa hawaya", "Ô Allah, maintiens-moi dans la vérité même lorsqu'elle contredit mes désirs."],
      ["La modestie", "اللهم لا ترفعني في نفسي واجعلني متواضعا لعبادك", "Allahumma la tarfani fi nafsi wa-jalni mutawadi an li ibadik", "Ô Allah, ne me laisse pas me croire supérieur et rends-moi humble envers Tes créatures."],
      ["La responsabilité du conseiller", "اللهم اجعلني عونا على الخير ولا تجعلني بابا للظلم", "Allahumma-jalni awnan ala al-khayr wa la tajalni baban lil-zulm", "Ô Allah, fais de moi un soutien au bien et jamais une porte ouverte à l'injustice."]
    ]
  },
  {
    nom: "Muhammad ibn Sirin al-Basri",
    surnom: "Ibn Sirin",
    naissance: "Vers 653, à Bassora",
    deces: "729, à Bassora",
    pays: "Irak",
    doctrine: "Islam sunnite",
    idee_principale: "La piété, la prudence dans l'interprétation et la connaissance des traditions.",
    oeuvre_majeure: "Transmission de hadiths et traditions relatives à l'interprétation des rêves",
    biographie: "Muhammad ibn Sirin est un savant musulman de la génération des Successeurs, né à Bassora vers 653 et mort en 729. Il est connu pour sa piété, son savoir religieux et sa maîtrise de l'interprétation des rêves. Son nom est traditionnellement associé à plusieurs ouvrages consacrés aux rêves, mais l'attribution directe du célèbre livre d'interprétation des rêves qui porte son nom demeure incertaine. Il est également reconnu comme transmetteur de traditions et figure importante de la première histoire intellectuelle musulmane.",
    religion: "Islam",
    invocations: [
      ["La clarté de l'esprit", "اللهم نور عقلي وافتح قلبي للفهم", "Allahumma nawwir aqli wa-ftah qalbi lil-fahm", "Ô Allah, illumine mon esprit et ouvre mon cœur à la compréhension."],
      ["La prudence dans l'interprétation", "اللهم ارزقني التثبت ولا تجعلني أقول بغير علم", "Allahumma-rzuqni at-tathabbuta wa la tajalni aqulu bi-ghayri ilm", "Ô Allah, accorde-moi la prudence et ne me laisse pas parler sans connaissance."],
      ["La vérité des intentions", "اللهم أصلح نيتي واجعل عملي صادقا", "Allahumma aslih niyyati wa-jal amali sadiqan", "Ô Allah, rectifie mon intention et rends mes actes sincères."],
      ["La protection du cœur", "اللهم احفظ قلبي من الوهم والغرور", "Allahumma-hfaz qalbi min al-wahm wa al-ghurur", "Ô Allah, protège mon cœur de l'illusion et de l'orgueil."],
      ["La connaissance bénéfique", "اللهم ارزقني علما نافعا وفهما نافذا", "Allahumma-rzuqni ilman nafi an wa fahman nafidhan", "Ô Allah, accorde-moi un savoir utile et une compréhension profonde."]
    ]
  }
];

const origine =
  "Composition originale contemporaine inspirée de thèmes spirituels ; ni citation historique ni extrait direct d'un texte sacré.";

db.imams.bulkWrite(
  personnes.map((p) => ({
    updateOne: {
      filter: { nom: p.nom },
      update: {
        $setOnInsert: {
          nom: p.nom,
          surnom: p.surnom,
          naissance: p.naissance,
          deces: p.deces,
          pays: p.pays,
          doctrine: p.doctrine,
          idee_principale: p.idee_principale,
          oeuvre_majeure: p.oeuvre_majeure,
          biographie: p.biographie,
          religion: p.religion
        }
      },
      upsert: true
    }
  }))
);

db.invocations.bulkWrite(
  personnes.flatMap((p) =>
    p.invocations.map((inv) => ({
      updateOne: {
        filter: { imam: p.nom, titre: inv[0] },
        update: {
          $setOnInsert: {
            imam: p.nom,
            titre: inv[0],
            arabe: inv[1],
            phonetique: inv[2],
            francais: inv[3],
            religion: p.religion,
            origine: origine
          }
        },
        upsert: true
      }
    }))
  )
);

print("\n========== VÉRIFICATION ==========");
print("Personnalités ajoutées au script :", personnes.length);
print("Invocations prévues :", personnes.length * 5);
print("Total des personnalités :", db.imams.countDocuments());
print("Total des invocations :", db.invocations.countDocuments());

print("\nInvocations par nouvelle personnalité :");
printjson(
  db.invocations.aggregate([
    { $match: { imam: { $in: personnes.map((p) => p.nom) } } },
    { $group: { _id: "$imam", nombre: { $sum: 1 } } },
    { $sort: { _id: 1 } }
  ]).toArray()
);

print("\n========== TERMINÉ ==========");
