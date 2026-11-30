
const personnes = [
  {
    nom: "Umar ibn Abd al-Aziz",
    surnom: "Umar II",
    naissance: 682,
    deces: 720,
    pays: "Arabie / Empire omeyyade",
    doctrine: "Islam sunnite",
    idee_principale: "Justice, équité et responsabilité du gouvernant",
    oeuvre_majeure: "Réformes administratives et religieuses",
    biographie: "Calife omeyyade connu pour sa piété, son sens de la justice et ses efforts pour réformer la gouvernance. Il est souvent surnommé le cinquième calife bien guidé.",
    religion: "Islam"
  },
  {
    nom: "Abdullah ibn al-Mubarak",
    surnom: "Ibn al-Mubarak",
    naissance: 736,
    deces: 797,
    pays: "Merv (actuel Turkménistan)",
    doctrine: "Islam sunnite / tradition prophétique et ascétisme",
    idee_principale: "Allier connaissance religieuse, piété, générosité et discipline spirituelle",
    oeuvre_majeure: "Kitab al-Zuhd wa al-Raqa'iq",
    biographie: "Éminent savant musulman, traditionniste, juriste et ascète. Il était reconnu pour sa connaissance du hadith, sa générosité et son engagement dans la recherche du savoir.",
    religion: "Islam"
  },
  {
    nom: "Salman al-Farisi",
    surnom: "Salman le Perse",
    naissance: null,
    deces: null,
    pays: "Perse (Iran actuel), puis Médine",
    doctrine: "Islam",
    idee_principale: "Recherche sincère de la vérité, humilité et fraternité",
    oeuvre_majeure: "Aucune œuvre écrite majeure attribuée avec certitude",
    biographie: "Compagnon du prophète Muhammad, Salman al-Farisi est connu pour son long cheminement spirituel avant sa conversion à l'islam. La tradition lui attribue notamment l'idée de creuser une tranchée lors de la bataille du Fossé.",
    religion: "Islam"
  },
  {
    nom: "Rabi ibn Khaytham",
    surnom: "Rabi al-Thawri",
    naissance: null,
    deces: null,
    pays: "Koufa (Irak actuel)",
    doctrine: "Islam sunnite / ascétisme",
    idee_principale: "Crainte révérencielle de Dieu, modestie et vigilance du cœur",
    oeuvre_majeure: "Aucune œuvre écrite majeure attribuée avec certitude",
    biographie: "Ascète musulman des premières générations, connu pour sa piété, sa retenue dans la parole et sa profonde méditation sur la vie spirituelle.",
    religion: "Islam"
  },
  {
    nom: "Malik ibn Dinar",
    surnom: "L'ascète de Bassora",
    naissance: null,
    deces: null,
    pays: "Bassora (Irak actuel)",
    doctrine: "Islam sunnite / ascétisme",
    idee_principale: "Repentir sincère, détachement du monde et purification de l'âme",
    oeuvre_majeure: "Aucune œuvre écrite majeure attribuée avec certitude",
    biographie: "Célèbre ascète des premières générations musulmanes, Malik ibn Dinar est associé à l'humilité, au repentir et à la recherche d'une vie entièrement tournée vers Dieu.",
    religion: "Islam"
  },
  {
    nom: "Moïse",
    surnom: "Moussa",
    naissance: null,
    deces: null,
    pays: "Égypte et région du Sinaï selon les traditions",
    doctrine: "Prophétisme et monothéisme",
    idee_principale: "Libération, foi en Dieu et transmission de la Loi",
    oeuvre_majeure: "La Torah",
    biographie: "Moïse, appelé Moussa dans le Coran, est une figure majeure des traditions juive, chrétienne et musulmane. Il est connu pour la sortie d'Égypte, son dialogue avec Dieu et la transmission de la Loi.",
    religion: "Judaïsme, christianisme et islam"
  },
  {
    nom: "Jésus",
    surnom: "Issa / Al-Masih",
    naissance: null,
    deces: null,
    pays: "Bethléem et région de Palestine",
    doctrine: "Prophétisme et monothéisme",
    idee_principale: "Miséricorde, compassion, foi et purification du cœur",
    oeuvre_majeure: "Évangile (dans la tradition chrétienne)",
    biographie: "Jésus, appelé Issa dans le Coran, est une figure centrale du christianisme et un prophète majeur de l'islam. Les traditions chrétienne et musulmane présentent des conceptions différentes de sa nature et de sa fin de vie.",
    religion: "Christianisme et islam"
  }
];

const operations = personnes.map(personne => ({
  updateOne: {
    filter: { nom: personne.nom },
    update: { $setOnInsert: personne },
    upsert: true
  }
}));

const resultat = db.imams.bulkWrite(operations);

print("Ajouts effectués : " + resultat.upsertedCount);
print("Personnalités déjà présentes : " + resultat.matchedCount);
print("Total dans la collection : " + db.imams.countDocuments());
