
const imams = [
  {
    nom: "Al-Ashajj al-Asri",
    surnom: "Le sage de la tribu Abd al-Qays",
    naissance: "Date inconnue",
    deces: "Date inconnue",
    pays: "Arabie orientale",
    doctrine: "Islam sunnite",
    idee_principale: "La patience, la maîtrise de soi, la douceur et la réflexion avant l'action.",
    oeuvre_majeure: "Aucune œuvre écrite connue ; il est principalement connu par les récits de la délégation d'Abd al-Qays.",
    biographie: "Al-Ashajj al-Asri était un membre éminent de la tribu Abd al-Qays et participa à une délégation venue rencontrer le Prophète Muhammad à Médine. Son surnom signifie celui qui porte une blessure ou une marque. Son nom personnel exact demeure incertain. Lors de l'arrivée de sa délégation, il prit le temps de se laver et de se préparer avant de se présenter au Prophète. Celui-ci loua chez lui deux qualités : la patience réfléchie et la pondération. Al-Ashajj est ainsi resté dans la mémoire musulmane comme un exemple de calme, de dignité et de maîtrise de soi.",
    religion: "Islam"
  },
  {
    nom: "Aktham ibn Sayfi al-Tamimi",
    surnom: "Le sage des Arabes",
    naissance: "Date inconnue, époque préislamique",
    deces: "Vers 630, date incertaine",
    pays: "Arabie",
    doctrine: "Sagesse arabe préislamique",
    idee_principale: "La prudence, la justice, la réflexion, l'éloquence et la sagesse dans les relations humaines.",
    oeuvre_majeure: "Paroles de sagesse et maximes transmises dans la littérature arabe ancienne.",
    biographie: "Aktham ibn Sayfi al-Tamimi est présenté par la tradition littéraire arabe comme l'un des grands sages de l'époque préislamique. Il appartenait à la tribu de Tamim et était réputé pour ses conseils, son éloquence et son jugement. De nombreuses maximes lui sont attribuées, portant sur la conduite humaine, l'amitié, la prudence et la justice. Les récits racontent qu'il aurait vécu jusqu'à l'avènement de l'islam et qu'il serait parti vers Médine avec des membres de son peuple pour rencontrer le Prophète, mais qu'il serait mort en chemin. Ces derniers éléments ne sont pas établis avec certitude. Son héritage est surtout celui d'une sagesse morale transmise par la littérature arabe.",
    religion: "Tradition arabe préislamique"
  },
  {
    nom: "Al-Khalil ibn Ahmad al-Farahidi",
    surnom: "Le maître de la langue arabe",
    naissance: "Vers 718 (100 H), à Oman",
    deces: "Vers 791 (175 H), à Bassora",
    pays: "Oman et Irak",
    doctrine: "Islam sunnite",
    idee_principale: "La connaissance, la précision du langage, la réflexion et la transmission du savoir.",
    oeuvre_majeure: "Kitab al-Ayn, ouvrage fondateur de la lexicographie arabe ; il est également associé à la systématisation de la prosodie arabe.",
    biographie: "Abu Abd al-Rahman al-Khalil ibn Ahmad al-Farahidi fut l'un des plus grands savants de la langue arabe. Originaire de la région d'Oman, il grandit et enseigna à Bassora, en Irak. Il contribua profondément au développement de la grammaire, de la phonétique et de l'étude des mots arabes. Son œuvre majeure, le Kitab al-Ayn, est considérée comme l'un des premiers grands dictionnaires de langue arabe. Il est également reconnu pour avoir établi les bases de la prosodie arabe, science qui étudie les mètres poétiques. Il fut le maître de Sibawayh, célèbre grammairien. Sa vie est associée à la simplicité, à la rigueur intellectuelle et à la recherche désintéressée du savoir.",
    religion: "Islam"
  },
  {
    nom: "Al-Ahnaf ibn Qays",
    surnom: "Le modèle de patience et de sagesse",
    naissance: "Avant l'avènement de l'islam",
    deces: "Vers 686-687, date approximative",
    pays: "Arabie et Irak",
    doctrine: "Islam sunnite",
    idee_principale: "La patience, la maîtrise de la colère, la diplomatie, la justice et la sagesse dans le commandement.",
    oeuvre_majeure: "Aucune œuvre écrite majeure connue ; ses paroles et décisions sont rapportées dans les chroniques historiques.",
    biographie: "Al-Ahnaf ibn Qays, également appelé al-Dahhak ibn Qays al-Tamimi dans certaines sources, fut un chef arabe de la tribu de Tamim et une figure importante des débuts de l'histoire islamique. Il se distingua par son intelligence politique, sa patience et sa capacité à apaiser les conflits entre tribus. Il participa à plusieurs campagnes militaires en Perse et au Khorassan, tout en étant reconnu pour sa prudence dans les affaires politiques. Il fut consulté par des dirigeants de son époque et joua un rôle dans la médiation de conflits. Les récits historiques soulignent surtout sa longanimité et son aptitude à éviter les affrontements inutiles. Il est resté un symbole de maîtrise de soi et de sagesse dans la tradition arabe.",
    religion: "Islam"
  },
  {
    nom: "Mahmud al-Warraq",
    surnom: "Le poète de l'ascétisme",
    naissance: "Date inconnue, probablement à Koufa",
    deces: "Vers 835 (220-230 H selon les sources)",
    pays: "Irak",
    doctrine: "Islam sunnite, poésie morale et ascétisme",
    idee_principale: "Le détachement du monde, le repentir, la sincérité, la méditation sur la mort et la sagesse.",
    oeuvre_majeure: "Diwan Mahmud ibn al-Hasan al-Warraq, recueil de poèmes et de maximes attribués au poète.",
    biographie: "Mahmud al-Warraq, généralement identifié comme Mahmud ibn al-Hasan al-Warraq, fut un poète de l'époque abbasside. Son surnom al-Warraq est lié au métier de copiste et de marchand de livres. Il est particulièrement connu pour ses poèmes de sagesse, ses exhortations morales et ses textes consacrés à l'ascétisme. Ses vers évoquent la brièveté de la vie, la fragilité des richesses, la sincérité des intentions et la nécessité de préparer son cœur à la rencontre avec Dieu. Les sources rapportent une évolution de sa poésie vers des thèmes de repentir et de spiritualité. Ses compositions ont été largement reprises dans la littérature arabe morale et ascétique.",
    religion: "Islam"
  }
];

const textes = [
  // Al-Ashajj al-Asri
  ["Al-Ashajj al-Asri", "La patience", "اللهم ارزقني الصبر والحلم", "Allahumma urzuqni as-sabra wal-hilm", "Ô Allah, accorde-moi la patience et la maîtrise de soi."],
  ["Al-Ashajj al-Asri", "La pondération", "اللهم علمني التروي قبل القرار", "Allahumma allimni at-tarawwi qabla al-qarar", "Ô Allah, apprends-moi à réfléchir avant de prendre une décision."],
  ["Al-Ashajj al-Asri", "La douceur", "اللهم اجعلني رفيقاً بعبادك", "Allahumma ij'alni rafiqan bi-ibadik", "Ô Allah, rends-moi doux et bienveillant envers Tes créatures."],
  ["Al-Ashajj al-Asri", "La dignité", "اللهم ارزقني الوقار وحسن الخلق", "Allahumma urzuqni al-waqara wa husna al-khuluq", "Ô Allah, accorde-moi la dignité et la noblesse de caractère."],
  ["Al-Ashajj al-Asri", "La maîtrise de la colère", "اللهم أعني على كظم الغيظ", "Allahumma a'inni ala kazm al-ghayz", "Ô Allah, aide-moi à maîtriser ma colère."],

  // Aktham ibn Sayfi al-Tamimi
  ["Aktham ibn Sayfi al-Tamimi", "La sagesse", "اللهم ارزقني الحكمة وحسن التدبير", "Allahumma urzuqni al-hikmata wa husna at-tadbir", "Ô Allah, accorde-moi la sagesse et le discernement."],
  ["Aktham ibn Sayfi al-Tamimi", "La parole juste", "اللهم اجعل كلامي حقاً وعدلاً", "Allahumma ij'al kalami haqqan wa adlan", "Ô Allah, fais que mes paroles soient justes et équitables."],
  ["Aktham ibn Sayfi al-Tamimi", "La prudence", "اللهم جنبني العجلة وسوء الاختيار", "Allahumma jannibni al-ajala wa su'a al-ikhtiyar", "Ô Allah, préserve-moi de la précipitation et des mauvais choix."],
  ["Aktham ibn Sayfi al-Tamimi", "La réconciliation", "اللهم أصلح بين القلوب", "Allahumma aslih bayna al-qulub", "Ô Allah, réconcilie les cœurs."],
  ["Aktham ibn Sayfi al-Tamimi", "La vérité", "اللهم اجعلني من أهل الصدق", "Allahumma ij'alni min ahli as-sidq", "Ô Allah, compte-moi parmi les gens sincères."],

  // Al-Khalil ibn Ahmad al-Farahidi
  ["Al-Khalil ibn Ahmad al-Farahidi", "Le savoir bénéfique", "اللهم زدني علماً نافعاً", "Allahumma zidni ilman nafi'an", "Ô Allah, augmente-moi en savoir bénéfique."],
  ["Al-Khalil ibn Ahmad al-Farahidi", "La compréhension", "اللهم افتح علي أبواب الفهم", "Allahumma iftah alayya abwaba al-fahm", "Ô Allah, ouvre-moi les portes de la compréhension."],
  ["Al-Khalil ibn Ahmad al-Farahidi", "L'humilité du savant", "اللهم لا تجعل العلم سبباً لكبري", "Allahumma la taj'al al-ilma sababan likibri", "Ô Allah, ne laisse pas le savoir devenir une cause d'orgueil."],
  ["Al-Khalil ibn Ahmad al-Farahidi", "La transmission", "اللهم اجعل علمي نافعاً للناس", "Allahumma ij'al ilmi nafi'an lin-nas", "Ô Allah, fais que mon savoir soit utile aux autres."],
  ["Al-Khalil ibn Ahmad al-Farahidi", "La précision", "اللهم ارزقني الدقة والأمانة", "Allahumma urzuqni ad-diqqata wal-amanah", "Ô Allah, accorde-moi la précision et l'honnêteté."],

  // Al-Ahnaf ibn Qays
  ["Al-Ahnaf ibn Qays", "La patience dans l'épreuve", "اللهم ارزقني صبراً جميلاً", "Allahumma urzuqni sabran jamilan", "Ô Allah, accorde-moi une belle patience dans les épreuves."],
  ["Al-Ahnaf ibn Qays", "La maîtrise de soi", "اللهم أعني على ضبط نفسي", "Allahumma a'inni ala dabti nafsi", "Ô Allah, aide-moi à maîtriser mon âme."],
  ["Al-Ahnaf ibn Qays", "La réconciliation", "اللهم اجعلني سبباً في الإصلاح", "Allahumma ij'alni sababan fil-islah", "Ô Allah, fais de moi une cause de réconciliation."],
  ["Al-Ahnaf ibn Qays", "La justice", "اللهم وفقني للعدل بين الناس", "Allahumma waffiqni lil-adli bayna an-nas", "Ô Allah, aide-moi à être juste envers les autres."],
  ["Al-Ahnaf ibn Qays", "Le courage réfléchi", "اللهم ارزقني شجاعة مع حكمة", "Allahumma urzuqni shaja'atan ma'a hikmah", "Ô Allah, accorde-moi un courage accompagné de sagesse."],

  // Mahmud al-Warraq
  ["Mahmud al-Warraq", "Le détachement du monde", "اللهم لا تجعل الدنيا أكبر همي", "Allahumma la taj'al ad-dunya akbara hammi", "Ô Allah, ne fais pas de ce monde ma plus grande préoccupation."],
  ["Mahmud al-Warraq", "Le repentir", "اللهم ارزقني توبة صادقة", "Allahumma urzuqni tawbatan sadiqah", "Ô Allah, accorde-moi un repentir sincère."],
  ["Mahmud al-Warraq", "La brièveté de la vie", "اللهم أعني على اغتنام أيامي", "Allahumma a'inni ala ightinami ayyami", "Ô Allah, aide-moi à employer mes jours dans le bien."],
  ["Mahmud al-Warraq", "La pureté de l'intention", "اللهم أخلص قلبي لوجهك", "Allahumma akhlis qalbi li-wajhik", "Ô Allah, rends mon cœur sincère envers Toi."],
  ["Mahmud al-Warraq", "La sagesse des paroles", "اللهم اجعل لساني رطباً بالحق", "Allahumma ij'al lisani ratban bil-haqq", "Ô Allah, fais que ma langue soit toujours attachée à la vérité."]
];

const invocations = textes.map(([imam, titre, arabe, phonetique, francais]) => ({
  imam,
  titre,
  arabe,
  phonetique,
  francais,
  religion: imam === "Aktham ibn Sayfi al-Tamimi"
    ? "Invocation originale contemporaine"
    : "Islam",
  origine: "Invocation originale inspirée de thèmes moraux et spirituels ; non une citation historique."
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
  invocations.map(x => ({
    updateOne: {
      filter: { imam: x.imam, titre: x.titre },
      update: { $setOnInsert: x },
      upsert: true
    }
  }))
);

print("Personnalités prévues :", imams.length);
print("Personnalités ajoutées :", r1.upsertedCount);
print("Invocations prévues :", invocations.length);
print("Invocations ajoutées :", r2.upsertedCount);
print("Total des personnalités :", db.imams.countDocuments());
print("Total des invocations :", db.invocations.countDocuments());
