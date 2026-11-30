
const imams = [
  {
    nom: "David",
    surnom: "Le roi-prophète et psalmiste",
    naissance: "Vers 1040 av. J.-C., date traditionnelle",
    deces: "Vers 970 av. J.-C., date traditionnelle",
    pays: "Royaume d'Israël",
    doctrine: "Traditions juive, chrétienne et islamique",
    idee_principale: "La louange, le repentir, la confiance en Dieu, le courage et l'humilité.",
    oeuvre_majeure: "Les Psaumes (Zabur dans la tradition islamique), traditionnellement associés à David.",
    biographie: "David est une figure majeure des traditions juive, chrétienne et musulmane. Dans les récits bibliques, il est berger, musicien, combattant, roi d'Israël et auteur traditionnel de nombreux Psaumes. Il est notamment connu pour son affrontement avec Goliath, son accession au trône et sa relation spirituelle avec Dieu. Les Psaumes associés à son nom expriment la louange, la détresse, le repentir, l'espérance et la confiance divine. Dans l'islam, Dawud est reconnu comme prophète et bénéficiaire du Zabur. Sa figure représente la force accompagnée de foi et l'humilité devant Dieu.",
    religion: "Judaïsme, christianisme et islam"
  },
  {
    nom: "Salomon",
    surnom: "Le roi de la sagesse",
    naissance: "Vers le Xe siècle av. J.-C., date traditionnelle",
    deces: "Vers le Xe siècle av. J.-C., date traditionnelle",
    pays: "Royaume d'Israël, Jérusalem",
    doctrine: "Traditions juive, chrétienne et islamique",
    idee_principale: "La sagesse, le discernement, la justice, la connaissance et la gratitude.",
    oeuvre_majeure: "Tradition biblique : Proverbes, Ecclésiaste et Cantique des cantiques lui sont traditionnellement associés.",
    biographie: "Salomon, appelé Sulayman dans la tradition islamique, est présenté comme le fils et successeur du roi David. Il est célèbre pour sa sagesse, son jugement et son règne associé à la construction du Premier Temple de Jérusalem dans la tradition biblique. Le récit du jugement des deux femmes venues réclamer un enfant est l'un des épisodes les plus connus de sa sagesse. Dans l'islam, Sulayman est un prophète et un roi auquel Dieu aurait accordé un pouvoir exceptionnel. Les traditions soulignent sa capacité à gouverner, son discernement et sa connaissance. Sa figure symbolise la sagesse qui doit rester accompagnée de justice et de reconnaissance envers Dieu.",
    religion: "Judaïsme, christianisme et islam"
  },
  {
    nom: "Baudouin IV de Jérusalem",
    surnom: "Le Roi lépreux",
    naissance: "1161, à Jérusalem",
    deces: "1185, à Jérusalem",
    pays: "Royaume de Jérusalem",
    doctrine: "Christianisme latin médiéval",
    idee_principale: "Le courage face à l'épreuve, le sens du devoir, la persévérance et la responsabilité du souverain.",
    oeuvre_majeure: "Aucune œuvre écrite personnelle connue ; son héritage est celui de son règne et des chroniques médiévales.",
    biographie: "Baudouin IV de Jérusalem fut roi du royaume latin de Jérusalem de 1174 jusqu'à sa mort en 1185. Fils du roi Amaury Ier, il fut atteint de la lèpre durant son enfance, maladie qui affaiblit progressivement son corps. Malgré cette épreuve, il conserva ses responsabilités royales et participa à la défense de son royaume face à Saladin. En 1177, il remporta avec ses forces une victoire importante à la bataille de Montgisard. Son règne fut marqué par des tensions politiques, des conflits militaires et des difficultés liées à sa santé. Il demeure une figure historique associée à la persévérance et à l'exercice du pouvoir dans des circonstances particulièrement difficiles.",
    religion: "Christianisme"
  }
];

const invocations = [
  // David : créations inspirées des thèmes des Psaumes
  ["David", "La louange", "اللهم اجعل قلبي عامراً بحمدك", "Allahumma ij'al qalbi amiran bihamdik", "Ô Dieu, fais que mon cœur soit rempli de Ta louange.", "Judaïsme, christianisme et islam"],
  ["David", "La confiance", "اللهم أنت ملجئي وقوتي", "Allahumma anta malja'i wa quwwati", "Ô Dieu, Tu es mon refuge et ma force.", "Judaïsme, christianisme et islam"],
  ["David", "Le repentir", "اللهم اغسل قلبي من الخطايا", "Allahumma ighsil qalbi min al-khataya", "Ô Dieu, purifie mon cœur de ses fautes.", "Judaïsme, christianisme et islam"],
  ["David", "La lumière", "اللهم أنر طريقي بنور رحمتك", "Allahumma anir tariqi binuri rahmatik", "Ô Dieu, éclaire mon chemin par la lumière de Ta miséricorde.", "Judaïsme, christianisme et islam"],
  ["David", "La paix intérieure", "اللهم امنح نفسي سلاماً لا يزول", "Allahumma imnah nafsi salaman la yazul", "Ô Dieu, accorde à mon âme une paix durable.", "Judaïsme, christianisme et islam"],

  // Salomon : créations inspirées des thèmes de la sagesse
  ["Salomon", "La sagesse", "اللهم ارزقني حكمة ترشد قلبي", "Allahumma urzuqni hikmatan turshidu qalbi", "Ô Dieu, accorde-moi une sagesse qui guide mon cœur.", "Judaïsme, christianisme et islam"],
  ["Salomon", "Le discernement", "اللهم ألهمني الصواب في أحكامي", "Allahumma alhimni as-sawaba fi ahkami", "Ô Dieu, inspire-moi des décisions justes.", "Judaïsme, christianisme et islam"],
  ["Salomon", "La justice", "اللهم اجعلني عادلاً رحيماً", "Allahumma ij'alni adilan rahiman", "Ô Dieu, rends-moi juste et miséricordieux.", "Judaïsme, christianisme et islam"],
  ["Salomon", "La gratitude", "اللهم أعني على شكر نعمك", "Allahumma a'inni ala shukri ni'amik", "Ô Dieu, aide-moi à reconnaître et à apprécier Tes bienfaits.", "Judaïsme, christianisme et islam"],
  ["Salomon", "La connaissance", "اللهم زدني فهماً وبصيرة", "Allahumma zidni fahman wa basirah", "Ô Dieu, augmente ma compréhension et ma clairvoyance.", "Judaïsme, christianisme et islam"],

  // Baudouin IV : créations inspirées de son courage et de sa persévérance
  ["Baudouin IV de Jérusalem", "Le courage dans l'épreuve", "اللهم امنحني قوة أمام الشدائد", "Allahumma imnahni quwwatan amama ash-shada'id", "Ô Dieu, donne-moi la force de faire face aux épreuves.", "Christianisme"],
  ["Baudouin IV de Jérusalem", "La persévérance", "اللهم ثبت قلبي حين تضعف قوتي", "Allahumma thabbit qalbi hina tad'ufu quwwati", "Ô Dieu, affermis mon cœur lorsque mes forces diminuent.", "Christianisme"],
  ["Baudouin IV de Jérusalem", "La responsabilité", "اللهم أعني على حمل الأمانة", "Allahumma a'inni ala haml al-amanah", "Ô Dieu, aide-moi à porter fidèlement mes responsabilités.", "Christianisme"],
  ["Baudouin IV de Jérusalem", "La paix", "اللهم اجعل السلام غايتي", "Allahumma ij'al as-salama ghayati", "Ô Dieu, fais de la paix mon objectif.", "Christianisme"],
  ["Baudouin IV de Jérusalem", "L'espérance", "اللهم لا تدع اليأس يسكن قلبي", "Allahumma la tada' al-ya'sa yaskunu qalbi", "Ô Dieu, ne laisse pas le désespoir habiter mon cœur.", "Christianisme"]
];

const docs = invocations.map(([imam, titre, arabe, phonetique, francais, religion]) => ({
  imam,
  titre,
  arabe,
  phonetique,
  francais,
  religion,
  origine: "Composition originale inspirée de thèmes spirituels ; ni citation historique ni extrait direct d'un texte sacré."
}));

const r1 = db.imams.bulkWrite(
  imams.map(x => ({
    updateOne: {
      filter: { nom: x.nom },
      update: { $setOnInsert: x },
      upsert: true
    }
  }))
);

const r2 = db.invocations.bulkWrite(
  docs.map(x => ({
    updateOne: {
      filter: { imam: x.imam, titre: x.titre },
      update: { $setOnInsert: x },
      upsert: true
    }
  }))
);

print("Personnalités ajoutées :", r1.upsertedCount);
print("Invocations ajoutées :", r2.upsertedCount);
print("Total personnalités :", db.imams.countDocuments());
print("Total invocations :", db.invocations.countDocuments());
