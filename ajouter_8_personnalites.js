
const personnes = [
  {
    nom: "Abd Allah ibn Umar",
    surnom: "Ibn Umar",
    naissance: "Vers 610, à La Mecque",
    deces: "Vers 693, à La Mecque",
    pays: "Arabie",
    doctrine: "Islam sunnite",
    idee_principale: "La piété, la fidélité à la tradition et la prudence dans les affaires religieuses.",
    oeuvre_majeure: "Transmission de nombreux hadiths",
    biographie: "Abd Allah ibn Umar est le fils du deuxième calife Umar ibn al-Khattab. Compagnon du Prophète Muhammad, il est connu pour sa dévotion, sa prudence et son attachement à la pratique religieuse. Il est devenu l'un des grands transmetteurs de hadiths de la première génération musulmane.",
    religion: "Islam",
    invocations: [
      ["La sincérité du cœur", "اللهم ارزقني قلبا صادقا وعملا خالصا لوجهك", "Allahumma-rzuqni qalban sadiqan wa amalan khalisan li-wajhik", "Ô Allah, accorde-moi un cœur sincère et des actes accomplis uniquement pour Toi."],
      ["La fidélité dans la foi", "اللهم ثبتني على الحق ولا تجعل قلبي يميل عن الهدى", "Allahumma thabbitni ala al-haqq wa la tajal qalbi yamيل an al-huda", "Ô Allah, affermis-moi dans la vérité et ne laisse pas mon cœur s'éloigner de la bonne voie."],
      ["La prudence dans les paroles", "اللهم اجعل لساني صادقا وقلبي حكيما", "Allahumma-jal lisani sadiqan wa qalbi hakiman", "Ô Allah, rends ma langue véridique et mon cœur sage."],
      ["La simplicité", "اللهم لا تجعل الدنيا أكبر همي ولا مبلغ علمي", "Allahumma la tajal ad-dunya akbara hammi wa la mablagha ilmi", "Ô Allah, ne fais pas de ce monde ma plus grande préoccupation ni la limite de mon savoir."],
      ["La constance dans la prière", "اللهم أعني على ذكرك وشكرك وحسن عبادتك", "Allahumma ainni ala dhikrika wa shukrika wa husni ibadatik", "Ô Allah, aide-moi à me souvenir de Toi, à Te remercier et à T'adorer de la meilleure manière."]
    ]
  },
  {
    nom: "Khalid ibn al-Walid",
    surnom: "Sayf Allah al-Maslul",
    naissance: "Vers 592, à La Mecque",
    deces: "Vers 642, à Homs ou Médine",
    pays: "Arabie",
    doctrine: "Islam",
    idee_principale: "Le courage, la discipline, la détermination et le sens du devoir.",
    oeuvre_majeure: "Commandement militaire lors des premières conquêtes musulmanes",
    biographie: "Khalid ibn al-Walid appartient à la tribu des Quraysh. D'abord adversaire des musulmans, il embrasse l'islam et devient l'un des principaux chefs militaires de son époque. Il participe notamment aux campagnes de Ridda et à la bataille du Yarmouk. Son surnom traditionnel est Sayf Allah al-Maslul, l'Épée dégainée de Dieu.",
    religion: "Islam",
    invocations: [
      ["Le courage face à l'épreuve", "اللهم ارزقني شجاعة في الحق وثباتا عند الشدائد", "Allahumma-rzuqni shaja atan fi al-haqq wa thabatan inda ash-shadaid", "Ô Allah, accorde-moi le courage de défendre la vérité et la fermeté dans les épreuves."],
      ["La maîtrise de soi", "اللهم اجعل قوتي في طاعتك لا في ظلم عبادك", "Allahumma-jal quwwati fi ta atika la fi zulmi ibadik", "Ô Allah, que ma force serve Ton obéissance et jamais l'injustice envers Tes créatures."],
      ["La victoire sur ses faiblesses", "اللهم انصرني على نفسي وأهوائي", "Allahumma-nsurni ala nafsi wa ahwai", "Ô Allah, aide-moi à vaincre mon ego et mes passions."],
      ["La responsabilité", "اللهم اجعلني أمينا فيما ائتمنتني عليه", "Allahumma-jalni aminan fima itamantani alayh", "Ô Allah, rends-moi digne de confiance dans toutes les responsabilités que Tu me confies."],
      ["La paix après le combat", "اللهم اجعل عاقبة قوتي رحمة وسلاما", "Allahumma-jal aqibata quwwati rahmatan wa salama", "Ô Allah, fais que la force conduise à la miséricorde et à la paix."]
    ]
  },
  {
    nom: "Sa'd ibn Abi Waqqas",
    surnom: "Abu Ishaq",
    naissance: "Vers 595, à La Mecque",
    deces: "Vers 674, près de Médine",
    pays: "Arabie",
    doctrine: "Islam sunnite",
    idee_principale: "La foi précoce, la confiance en Dieu et la responsabilité du commandement.",
    oeuvre_majeure: "Commandement à la bataille d'al-Qadisiyya",
    biographie: "Sa'd ibn Abi Waqqas est l'un des premiers compagnons à avoir embrassé l'islam. Archer réputé, il participe à plusieurs événements majeurs de la première communauté musulmane. Sous le calife Umar ibn al-Khattab, il commande les forces musulmanes à al-Qadisiyya et contribue à la fondation de Kufa.",
    religion: "Islam",
    invocations: [
      ["La confiance en Dieu", "اللهم اجعل توكلي عليك صادقا في كل أمري", "Allahumma-jal tawakkuli alayka sadiqan fi kulli amri", "Ô Allah, rends ma confiance en Toi sincère dans toutes mes affaires."],
      ["La patience", "اللهم ارزقني صبرا جميلا وقلبا مطمئنا", "Allahumma-rzuqni sabran jamilan wa qalban mutmainnan", "Ô Allah, accorde-moi une belle patience et un cœur apaisé."],
      ["La gratitude", "اللهم اجعلني شاكرا لنعمك حامدا لفضلك", "Allahumma-jalni shakiran lini amika hamidan lifadlik", "Ô Allah, fais de moi un être reconnaissant pour Tes bienfaits et louant Ta grâce."],
      ["La protection", "اللهم احفظني من كل سوء واهدني إلى الخير", "Allahumma-hfazni min kulli su wa ihdini ila al-khayr", "Ô Allah, protège-moi de tout mal et guide-moi vers le bien."],
      ["La juste décision", "اللهم ألهمني الصواب في قولي وعملي", "Allahumma alhimni as-sawaba fi qawli wa amali", "Ô Allah, inspire-moi les décisions justes dans mes paroles et mes actes."]
    ]
  },
  {
    nom: "Yazid ibn Maysara al-Jubayri",
    surnom: "Abu Halbas",
    naissance: "Dates de naissance inconnues",
    deces: "Époque des premières générations musulmanes",
    pays: "Syrie",
    doctrine: "Islam",
    idee_principale: "L'ascèse, le rappel de Dieu et la purification intérieure.",
    oeuvre_majeure: "Transmission de récits et enseignements spirituels",
    biographie: "Yazid ibn Maysara al-Jubayri est un transmetteur syrien mentionné dans les ouvrages consacrés aux narrateurs. Il est associé à Damas et rapporte notamment des traditions de figures religieuses de son époque. Certaines études le rapprochent du courant ancien de l'ascétisme musulman. Les détails de sa vie restent peu documentés.",
    religion: "Islam",
    invocations: [
      ["La purification intérieure", "اللهم طهر قلبي من الرياء وحب الظهور", "Allahumma tahhir qalbi min ar-riya wa hubb az-zuhur", "Ô Allah, purifie mon cœur de l'ostentation et du désir d'être admiré."],
      ["Le détachement du monde", "اللهم لا تجعل الدنيا تسكن قلبي وتصرفني عنك", "Allahumma la tajal ad-dunya taskunu qalbi wa tasrifuni ank", "Ô Allah, ne laisse pas ce monde prendre possession de mon cœur et m'éloigner de Toi."],
      ["Le souvenir de Dieu", "اللهم اجعل ذكرك نورا في قلبي", "Allahumma-jal dhikrika nuran fi qalbi", "Ô Allah, fais de Ton souvenir une lumière dans mon cœur."],
      ["La sincérité dans la solitude", "اللهم أصلح سريرتي كما أصلحت علانيتي", "Allahumma aslih sarirati kama aslaha alaniyati", "Ô Allah, améliore mon for intérieur comme Tu améliores mon apparence extérieure."],
      ["La douceur de la foi", "اللهم أذق قلبي حلاوة الإيمان", "Allahumma adhiq qalbi halawata al-iman", "Ô Allah, fais goûter à mon cœur la douceur de la foi."]
    ]
  },
  {
    nom: "Muslim ibn Yasar al-Basri",
    surnom: "Abu Abd Allah",
    naissance: "Dates de naissance inconnues",
    deces: "Vers 100 de l'Hégire",
    pays: "Bassora et La Mecque",
    doctrine: "Islam sunnite",
    idee_principale: "La connaissance religieuse, la dévotion et la sagesse dans la pratique.",
    oeuvre_majeure: "Enseignement juridique et transmission de traditions",
    biographie: "Muslim ibn Yasar al-Basri est un juriste de la génération des Successeurs, établi à Bassora puis associé à La Mecque. Il est cité parmi les juristes réputés de Bassora et décrit dans les ouvrages biographiques comme un homme de dévotion et d'ascèse. Il est connu pour son enseignement et sa transmission.",
    religion: "Islam",
    invocations: [
      ["La connaissance utile", "اللهم علمني ما ينفعني وانفعني بما علمتني", "Allahumma allimni ma yanfauni wanfani bima allamtani", "Ô Allah, enseigne-moi ce qui m'est utile et fais-moi profiter de ce que Tu m'as appris."],
      ["La présence dans la prière", "اللهم اجمع قلبي عليك في صلاتي وذكري", "Allahumma-jma qalbi alayka fi salati wa dhikri", "Ô Allah, rassemble mon cœur auprès de Toi dans ma prière et Ton souvenir."],
      ["La sagesse", "اللهم ارزقني فقها في الدين وبصيرة في القلب", "Allahumma-rzuqni fiqhan fi ad-din wa basiratan fi al-qalb", "Ô Allah, accorde-moi une compréhension profonde de la religion et une clairvoyance du cœur."],
      ["La modestie", "اللهم جنبني الكبر واجعلني متواضعا للحق", "Allahumma jannibni al-kibr wa-jalni mutawadi an lil-haqq", "Ô Allah, éloigne-moi de l'orgueil et rends-moi humble devant la vérité."],
      ["La bonne conduite", "اللهم زينني بحسن الخلق وجميل العمل", "Allahumma zayyinni bi-husni al-khuluq wa jamil al-amal", "Ô Allah, embellis-moi par un bon caractère et de belles actions."]
    ]
  },
  {
    nom: "Mubarak ibn Fadala",
    surnom: "Abu Fadala",
    naissance: "Dates de naissance inconnues",
    deces: "Vers 164 de l'Hégire",
    pays: "Bassora",
    doctrine: "Islam",
    idee_principale: "La transmission du savoir et la responsabilité de rapporter fidèlement.",
    oeuvre_majeure: "Transmission de hadiths",
    biographie: "Mubarak ibn Fadala ibn Abd al-Rahman est un transmetteur de hadiths associé à Bassora. Il a rapporté des traditions de plusieurs autorités de son époque et figure dans les ouvrages consacrés aux narrateurs. Les spécialistes ont reconnu sa place dans la transmission tout en signalant des réserves techniques concernant certaines de ses méthodes de narration.",
    religion: "Islam",
    invocations: [
      ["La fidélité au savoir", "اللهم اجعلني أمينا في العلم صادقا في نقله", "Allahumma-jalni aminan fi al-ilm sadiqan fi naqlih", "Ô Allah, rends-moi digne de confiance dans le savoir et sincère lorsque je le transmets."],
      ["La protection contre l'erreur", "اللهم جنبني الزلل في القول والعمل", "Allahumma jannibni az-zalal fi al-qawl wa al-amal", "Ô Allah, préserve-moi de l'erreur dans mes paroles et mes actes."],
      ["L'humilité du savant", "اللهم لا تجعل علمي سببا لكبري", "Allahumma la tajal ilmi sababan li-kibri", "Ô Allah, ne fais pas de mon savoir une cause d'orgueil."],
      ["La mémoire et la compréhension", "اللهم افتح علي أبواب الفهم والحفظ", "Allahumma-ftah alayya abwaba al-fahm wa al-hifz", "Ô Allah, ouvre-moi les portes de la compréhension et de la mémoire."],
      ["La transmission bénéfique", "اللهم اجعل ما أتعلمه نورا لي وللناس", "Allahumma-jal ma ata allamuhu nuran li wa lin-nas", "Ô Allah, fais de ce que j'apprends une lumière pour moi et pour les autres."]
    ]
  },
  {
    nom: "Hisham ibn Abd al-Malik",
    surnom: "Calife omeyyade",
    naissance: "Vers 691, à Damas",
    deces: "743, à Rusafa",
    pays: "Syrie",
    doctrine: "Islam",
    idee_principale: "Le gouvernement, l'administration et la responsabilité du pouvoir.",
    oeuvre_majeure: "Administration du califat omeyyade de 724 à 743",
    biographie: "Hisham ibn Abd al-Malik est le dixième calife omeyyade. Il règne de 724 à 743 et dirige un vaste territoire depuis le centre politique syrien. Son règne est marqué par des campagnes militaires, des révoltes dans plusieurs provinces et des travaux de construction. Son rôle est celui d'un souverain historique, et non celui d'un maître spirituel.",
    religion: "Islam",
    invocations: [
      ["La justice dans le pouvoir", "اللهم اجعلني عادلا ولا تجعل القوة سببا للظلم", "Allahumma-jalni adilan wa la tajal al-quwwata sababan lil-zulm", "Ô Allah, rends-moi juste et ne laisse pas la puissance devenir une cause d'injustice."],
      ["La responsabilité", "اللهم أعني على أداء الأمانة وحفظ الحقوق", "Allahumma ainni ala ada al-amanah wa hifz al-huquq", "Ô Allah, aide-moi à assumer mes responsabilités et à préserver les droits."],
      ["La sagesse dans la décision", "اللهم ارزقني رأيا سديدا وحكما حكيما", "Allahumma-rzuqni ra'yan sadidan wa hukman hakiman", "Ô Allah, accorde-moi un jugement droit et des décisions empreintes de sagesse."],
      ["L'écoute des faibles", "اللهم لا تجعلني أغفل عن صوت المظلوم", "Allahumma la tajalni aghful an sawt al-mazlum", "Ô Allah, ne me laisse jamais ignorer la voix de celui qui subit l'injustice."],
      ["La paix des peuples", "اللهم أصلح أحوال الناس واجعل بين القلوب رحمة", "Allahumma aslih ahwal an-nas wa-jal bayna al-qulub rahmah", "Ô Allah, améliore la condition des peuples et place la miséricorde entre les cœurs."]
    ]
  },
  {
    nom: "Abd Allah ibn al-Muqaffa",
    surnom: "Ibn al-Muqaffa",
    naissance: "Vers 720, dans le Fars",
    deces: "Vers 757, à Bassora",
    pays: "Perse et Irak",
    doctrine: "Islam après sa conversion",
    idee_principale: "La sagesse, la littérature, la réflexion politique et la transmission des cultures.",
    oeuvre_majeure: "Kalila wa Dimna",
    biographie: "Abd Allah ibn al-Muqaffa, né Ruzbih dans une famille d'origine persane, devient l'un des grands prosateurs de langue arabe du VIIIe siècle. Il travaille comme secrétaire de chancellerie et contribue à transmettre des œuvres et des idées issues des traditions persanes et indiennes. Il est particulièrement connu pour sa version arabe de Kalila wa Dimna. Il meurt à Bassora vers 757 dans un contexte de conflit politique.",
    religion: "Islam",
    invocations: [
      ["La sagesse dans les mots", "اللهم اجعل كلامي نورا وصدقي طريقا", "Allahumma-jal kalami nuran wa sidqi tariqan", "Ô Allah, fais de mes paroles une lumière et de ma sincérité un chemin."],
      ["L'intelligence humble", "اللهم زدني فهما ولا تملأ قلبي غرورا", "Allahumma zidni fahman wa la tamla qalbi ghurura", "Ô Allah, augmente ma compréhension sans remplir mon cœur d'orgueil."],
      ["La vérité", "اللهم أرني الحق حقا وارزقني اتباعه", "Allahumma arini al-haqqa haqqan warzuqni ittiba ah", "Ô Allah, montre-moi la vérité comme vérité et accorde-moi de la suivre."],
      ["La parole qui rassemble", "اللهم اجعل لساني سببا للإصلاح لا للخصام", "Allahumma-jal lisani sababan lil-islah la lil-khisam", "Ô Allah, fais de ma langue un moyen de réconciliation et non de querelle."],
      ["La connaissance des peuples", "اللهم اجعل اختلاف الناس بابا للتعارف والحكمة", "Allahumma-jal ikhtilaf an-nas baban lil-ta aruf wal-hikmah", "Ô Allah, fais de la diversité des peuples une porte vers la connaissance mutuelle et la sagesse."]
    ]
  }
];

const origine =
  "Composition originale contemporaine inspirée de thèmes spirituels ; ni citation historique ni extrait direct d'un texte sacré.";

const operationsImams = personnes.map((p) => ({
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
}));

db.imams.bulkWrite(operationsImams);

const operationsInvocations = personnes.flatMap((p) =>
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
);

db.invocations.bulkWrite(operationsInvocations);

print("\n========== VÉRIFICATION ==========");
print("Personnalités dans le fichier :", personnes.length);
print("Invocations prévues :", personnes.length * 5);
print("Total des personnalités en base :", db.imams.countDocuments());
print("Total des invocations en base :", db.invocations.countDocuments());

print("\nNombre d'invocations par personnalité :");
printjson(
  db.invocations.aggregate([
    {
      $match: {
        imam: {
          $in: personnes.map((p) => p.nom)
        }
      }
    },
    {
      $group: {
        _id: "$imam",
        nombre: { $sum: 1 }
      }
    },
    { $sort: { _id: 1 } }
  ]).toArray()
);

print("\n========== TERMINÉ ==========");
