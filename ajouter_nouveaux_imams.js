
const imams = [
  {
    nom: "Abu Dharr al-Ghifari",
    surnom: "Le compagnon ascète",
    naissance: "Vers 590, date approximative",
    deces: "Vers 652 (32 H), à al-Rabadha",
    pays: "Arabie",
    doctrine: "Islam sunnite",
    idee_principale: "L'ascétisme, la sincérité, la justice sociale et la solidarité envers les pauvres.",
    oeuvre_majeure: "Aucune œuvre écrite majeure ne lui est attribuée ; ses enseignements sont transmis dans les recueils de hadiths et les biographies des compagnons.",
    biographie: "Abu Dharr al-Ghifari, dont le nom est généralement donné comme Jundub ibn Junada, fut l'un des premiers compagnons du Prophète Muhammad. Originaire de la tribu des Ghifar, il se rendit à La Mecque après avoir entendu parler de la nouvelle prédication et embrassa très tôt l'islam. Il est connu pour sa franchise, son courage et son mode de vie austère. Il dénonçait l'accumulation excessive des richesses et rappelait l'importance de partager avec les personnes démunies. Il passa une partie de sa vie à Médine et en Syrie, avant de se retirer à al-Rabadha, où il mourut vers 652. Sa mémoire est associée à la simplicité, à la justice et à la fidélité à ses convictions.",
    religion: "Islam"
  },
  {
    nom: "Al-Mu'tamir ibn Sulayman",
    surnom: "Abu Muhammad al-Taymi",
    naissance: "106 H (vers 724)",
    deces: "187 H (vers 803), à Bassora",
    pays: "Irak",
    doctrine: "Islam sunnite",
    idee_principale: "La transmission fidèle du savoir, la précision dans les hadiths et la dévotion.",
    oeuvre_majeure: "Aucune œuvre personnelle majeure conservée ; ses transmissions sont rapportées dans les recueils de hadiths.",
    biographie: "Al-Mu'tamir ibn Sulayman al-Taymi fut un éminent traditionniste de Bassora, en Irak. Fils du savant Sulayman al-Taymi, il grandit dans un environnement marqué par l'étude religieuse. Il transmit des récits de son père ainsi que d'autres maîtres réputés. De nombreux savants, parmi lesquels Ahmad ibn Hanbal et Yahya ibn Ma'in, rapportèrent des traditions transmises par lui. Les spécialistes de sa génération le décrivirent comme un transmetteur fiable, précis et profondément dévoué à l'adoration. Sa vie témoigne de l'importance accordée à la rigueur, à la mémoire et à la fidélité dans la transmission du savoir religieux. Il mourut en 187 de l'hégire.",
    religion: "Islam"
  },
  {
    nom: "Sufyan al-Thawri",
    surnom: "Abu Abd Allah, imam de Koufa",
    naissance: "97 H (vers 716), à Koufa",
    deces: "161 H (vers 778), à Bassora",
    pays: "Irak",
    doctrine: "Islam sunnite, tradition juridique et spirituelle",
    idee_principale: "La fidélité aux sources religieuses, la connaissance, l'indépendance intellectuelle et l'ascétisme.",
    oeuvre_majeure: "Des recueils et enseignements juridiques et traditionnels lui sont attribués, notamment des ouvrages de hadith et de jurisprudence transmis par ses élèves.",
    biographie: "Sufyan al-Thawri, de son nom complet Sufyan ibn Sa'id ibn Masruq, naquit à Koufa en 97 H. Il devint l'un des plus grands spécialistes du hadith et du droit musulman de son époque. Il voyagea dans plusieurs régions, notamment au Hijaz, au Khorassan et à Bassora, afin d'étudier et de transmettre les traditions. Son savoir, sa piété et son indépendance face au pouvoir politique lui valurent une grande considération. Il est associé à l'école juridique thawriyya, qui ne s'est toutefois pas maintenue comme les grandes écoles sunnites. Connu également pour son ascétisme, il insistait sur la sincérité de l'intention et la nécessité de mettre le savoir en pratique. Il mourut à Bassora en 161 H.",
    religion: "Islam"
  },
  {
    nom: "Fudayl ibn Iyad",
    surnom: "Abu Ali, le maître de l'ascétisme",
    naissance: "Date incertaine, au Khorassan",
    deces: "187 H (vers 803), à La Mecque",
    pays: "Khorassan, puis La Mecque",
    doctrine: "Islam sunnite, ascétisme et spiritualité",
    idee_principale: "Le repentir sincère, la purification du cœur, la crainte révérencielle de Dieu et la sincérité.",
    oeuvre_majeure: "Ses paroles et enseignements spirituels sont rapportés dans les ouvrages classiques de biographies et d'ascétisme.",
    biographie: "Fudayl ibn Iyad, connu sous le nom d'Abu Ali, était un maître spirituel originaire du Khorassan. Les récits anciens évoquent une jeunesse marquée par une vie éloignée de la piété, suivie d'un repentir profond qui transforma son existence. Il se rendit à Koufa, où il étudia notamment les traditions religieuses, puis s'installa à La Mecque. Il devint célèbre pour son ascétisme, sa méditation sur la mort, son exigence envers lui-même et ses conseils adressés aux croyants comme aux dirigeants. Il accordait une importance essentielle à la sincérité des actes et à la purification intérieure. Il refusa, selon les récits biographiques, plusieurs présents provenant des autorités politiques. Il mourut à La Mecque en 187 H.",
    religion: "Islam"
  }
];

const invocations = [
  // Abu Dharr al-Ghifari
  ["Abu Dharr al-Ghifari", "La simplicité du cœur", "اللهم ارزقني قلباً زاهداً ونفساً قانعة", "Allahumma urzuqni qalban zahidan wa nafsan qani'ah", "Ô Allah, accorde-moi un cœur détaché du superflu et une âme satisfaite."],
  ["Abu Dharr al-Ghifari", "La défense des faibles", "اللهم اجعلني نصيراً للمظلومين", "Allahumma ij'alni nasiran lil-mazlumin", "Ô Allah, fais de moi un soutien pour les personnes opprimées."],
  ["Abu Dharr al-Ghifari", "La richesse de l'âme", "اللهم أغن قلبي بالقناعة", "Allahumma aghni qalbi bil-qana'ah", "Ô Allah, enrichis mon cœur par le contentement."],
  ["Abu Dharr al-Ghifari", "Le courage de la vérité", "اللهم ارزقني شجاعة قول الحق", "Allahumma urzuqni shaja'ata qawl al-haqq", "Ô Allah, accorde-moi le courage de dire la vérité."],
  ["Abu Dharr al-Ghifari", "La générosité", "اللهم اجعلني كريماً مع عبادك", "Allahumma ij'alni kariman ma'a ibadik", "Ô Allah, rends-moi généreux envers Tes créatures."],

  // Al-Mu'tamir ibn Sulayman
  ["Al-Mu'tamir ibn Sulayman", "La fidélité au savoir", "اللهم ارزقني الأمانة في العلم", "Allahumma urzuqni al-amanata fil-ilm", "Ô Allah, accorde-moi l'honnêteté et la fidélité dans la connaissance."],
  ["Al-Mu'tamir ibn Sulayman", "La précision des paroles", "اللهم جنبني الخطأ والزلل", "Allahumma jannibni al-khata'a waz-zalal", "Ô Allah, préserve-moi de l'erreur et du faux pas."],
  ["Al-Mu'tamir ibn Sulayman", "La dévotion", "اللهم أعني على ذكرك وعبادتك", "Allahumma a'inni ala dhikrika wa ibadatik", "Ô Allah, aide-moi à me souvenir de Toi et à T'adorer."],
  ["Al-Mu'tamir ibn Sulayman", "La bonne compréhension", "اللهم افتح قلبي لفهم العلم النافع", "Allahumma iftah qalbi lifahm al-ilm an-nafi", "Ô Allah, ouvre mon cœur à la compréhension du savoir bénéfique."],
  ["Al-Mu'tamir ibn Sulayman", "La sincérité", "اللهم اجعل عملي خالصاً لوجهك", "Allahumma ij'al amali khalisan li-wajhik", "Ô Allah, rends mes actes sincères et accomplis pour Toi."],

  // Sufyan al-Thawri
  ["Sufyan al-Thawri", "La sincérité intérieure", "اللهم طهر قلبي من الرياء", "Allahumma tahhir qalbi min ar-riya", "Ô Allah, purifie mon cœur de toute ostentation."],
  ["Sufyan al-Thawri", "La sagesse", "اللهم ارزقني الحكمة والبصيرة", "Allahumma urzuqni al-hikmata wal-basirah", "Ô Allah, accorde-moi la sagesse et la clairvoyance."],
  ["Sufyan al-Thawri", "L'indépendance du cœur", "اللهم لا تجعل قلبي متعلقاً بغيرك", "Allahumma la taj'al qalbi muta'alliqan bighayrik", "Ô Allah, ne laisse pas mon cœur s'attacher à autre que Toi."],
  ["Sufyan al-Thawri", "La connaissance utile", "اللهم انفعني بما علمتني وعلمني ما ينفعني", "Allahumma anfa'ni bima allamtani wa allimni ma yanfa'uni", "Ô Allah, fais-moi profiter de ce que Tu m'as appris et enseigne-moi ce qui m'est utile."],
  ["Sufyan al-Thawri", "La vigilance spirituelle", "اللهم اجعلني من الذاكرين لك كثيراً", "Allahumma ij'alni min adh-dhakirina laka kathiran", "Ô Allah, compte-moi parmi ceux qui se souviennent souvent de Toi."],

  // Fudayl ibn Iyad
  ["Fudayl ibn Iyad", "Le repentir sincère", "اللهم ارزقني توبة نصوحاً", "Allahumma urzuqni tawbatan nasuha", "Ô Allah, accorde-moi un repentir sincère et profond."],
  ["Fudayl ibn Iyad", "La purification du cœur", "اللهم نق قلبي من الذنوب", "Allahumma naqqi qalbi min adh-dhunub", "Ô Allah, purifie mon cœur de mes fautes."],
  ["Fudayl ibn Iyad", "La crainte révérencielle", "اللهم ارزقني خشيتك في السر والعلن", "Allahumma urzuqni khashyataka fis-sirri wal-alan", "Ô Allah, accorde-moi de Te respecter dans le secret comme au grand jour."],
  ["Fudayl ibn Iyad", "La sincérité des actes", "اللهم أصلح نيتي وعملي", "Allahumma aslih niyyati wa amali", "Ô Allah, améliore mon intention et mes actions."],
  ["Fudayl ibn Iyad", "L'espérance en Dieu", "اللهم لا تقنطني من رحمتك", "Allahumma la tuqannitni min rahmatik", "Ô Allah, ne me laisse jamais désespérer de Ta miséricorde."]
].map(([imam, titre, arabe, phonetique, francais]) => ({
  imam,
  titre,
  arabe,
  phonetique,
  francais,
  religion: "Islam",
  origine: "Invocation originale inspirée de thèmes spirituels ; non une citation historique."
}));

// Ajout des personnalités sans créer de doublons sur leur nom.
const resultImams = db.imams.bulkWrite(
  imams.map(imam => ({
    updateOne: {
      filter: { nom: imam.nom },
      update: { $setOnInsert: imam },
      upsert: true
    }
  }))
);

// Ajout des invocations sans créer de doublons sur imam + titre.
const resultInvocations = db.invocations.bulkWrite(
  invocations.map(invocation => ({
    updateOne: {
      filter: {
        imam: invocation.imam,
        titre: invocation.titre
      },
      update: { $setOnInsert: invocation },
      upsert: true
    }
  }))
);

print("Personnalités prévues :", imams.length);
print("Nouvelles personnalités ajoutées :", resultImams.upsertedCount);
print("Invocations prévues :", invocations.length);
print("Nouvelles invocations ajoutées :", resultInvocations.upsertedCount);
print("Total personnalités :", db.imams.countDocuments());
print("Total invocations :", db.invocations.countDocuments());
