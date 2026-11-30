
const invocations = [
  // Umar ibn Abd al-Aziz
  {
    imam: "Umar ibn Abd al-Aziz",
    titre: "Justice et équité",
    arabe: "اللهم اجعلني عادلاً في قولي وعملي",
    phonetique: "Allahumma ij'alni adilan fi qawli wa amali",
    francais: "Ô Allah, rends-moi juste dans mes paroles et dans mes actes.",
    religion: "Islam"
  },
  {
    imam: "Umar ibn Abd al-Aziz",
    titre: "Humilité devant Dieu",
    arabe: "اللهم ارزقني التواضع والإخلاص",
    phonetique: "Allahumma urzuqni at-tawadu'a wal-ikhlas",
    francais: "Ô Allah, accorde-moi l'humilité et la sincérité.",
    religion: "Islam"
  },
  {
    imam: "Umar ibn Abd al-Aziz",
    titre: "Responsabilité",
    arabe: "اللهم أعني على أداء الأمانة",
    phonetique: "Allahumma a'inni ala ada'i al-amanah",
    francais: "Ô Allah, aide-moi à assumer fidèlement mes responsabilités.",
    religion: "Islam"
  },
  {
    imam: "Umar ibn Abd al-Aziz",
    titre: "La vérité",
    arabe: "اللهم اجعل الحق أحب إلي من نفسي",
    phonetique: "Allahumma ij'al al-haqqa ahabba ilayya min nafsi",
    francais: "Ô Allah, fais que la vérité me soit plus chère que mon propre intérêt.",
    religion: "Islam"
  },
  {
    imam: "Umar ibn Abd al-Aziz",
    titre: "La paix intérieure",
    arabe: "اللهم املأ قلبي بالسكينة والرضا",
    phonetique: "Allahumma imla' qalbi bis-sakinati war-rida",
    francais: "Ô Allah, remplis mon cœur de sérénité et de contentement.",
    religion: "Islam"
  },

  // Abdullah ibn al-Mubarak
  {
    imam: "Abdullah ibn al-Mubarak",
    titre: "La connaissance utile",
    arabe: "اللهم ارزقني علماً نافعاً وعملاً صالحاً",
    phonetique: "Allahumma urzuqni ilman nafi'an wa amalan salihan",
    francais: "Ô Allah, accorde-moi une connaissance bénéfique et des actes vertueux.",
    religion: "Islam"
  },
  {
    imam: "Abdullah ibn al-Mubarak",
    titre: "La sincérité",
    arabe: "اللهم طهر نيتي من الرياء",
    phonetique: "Allahumma tahhir niyyati min ar-riya",
    francais: "Ô Allah, purifie mon intention de toute ostentation.",
    religion: "Islam"
  },
  {
    imam: "Abdullah ibn al-Mubarak",
    titre: "La générosité",
    arabe: "اللهم اجعل يدي مبسوطة بالخير",
    phonetique: "Allahumma ij'al yadi mabsutatan bil-khayr",
    francais: "Ô Allah, fais de ma main un instrument de bien et de générosité.",
    religion: "Islam"
  },
  {
    imam: "Abdullah ibn al-Mubarak",
    titre: "La compagnie des sages",
    arabe: "اللهم ارزقني صحبة الصالحين",
    phonetique: "Allahumma urzuqni suhbat as-salihin",
    francais: "Ô Allah, accorde-moi la compagnie des personnes vertueuses.",
    religion: "Islam"
  },
  {
    imam: "Abdullah ibn al-Mubarak",
    titre: "La persévérance",
    arabe: "اللهم ثبتني على طريق الخير",
    phonetique: "Allahumma thabbitni ala tariq al-khayr",
    francais: "Ô Allah, affermis-moi sur le chemin du bien.",
    religion: "Islam"
  },

  // Salman al-Farisi
  {
    imam: "Salman al-Farisi",
    titre: "La recherche de la vérité",
    arabe: "اللهم دلني على طريق الحق",
    phonetique: "Allahumma dullani ala tariq al-haqq",
    francais: "Ô Allah, guide-moi vers le chemin de la vérité.",
    religion: "Islam"
  },
  {
    imam: "Salman al-Farisi",
    titre: "La patience",
    arabe: "اللهم ارزقني صبراً جميلاً",
    phonetique: "Allahumma urzuqni sabran jamilan",
    francais: "Ô Allah, accorde-moi une belle patience.",
    religion: "Islam"
  },
  {
    imam: "Salman al-Farisi",
    titre: "La fraternité",
    arabe: "اللهم اجمع قلوبنا على المحبة والخير",
    phonetique: "Allahumma ijma' qulubana ala al-mahabbati wal-khayr",
    francais: "Ô Allah, réunis nos cœurs dans l'amour et le bien.",
    religion: "Islam"
  },
  {
    imam: "Salman al-Farisi",
    titre: "La sagesse",
    arabe: "اللهم ارزقني الحكمة وحسن التدبير",
    phonetique: "Allahumma urzuqni al-hikmata wa husna at-tadbir",
    francais: "Ô Allah, accorde-moi la sagesse et le discernement.",
    religion: "Islam"
  },
  {
    imam: "Salman al-Farisi",
    titre: "La gratitude",
    arabe: "اللهم أعني على شكر نعمك",
    phonetique: "Allahumma a'inni ala shukri ni'amik",
    francais: "Ô Allah, aide-moi à être reconnaissant pour Tes bienfaits.",
    religion: "Islam"
  },

  // Rabi ibn Khaytham
  {
    imam: "Rabi ibn Khaytham",
    titre: "La vigilance du cœur",
    arabe: "اللهم أيقظ قلبي من الغفلة",
    phonetique: "Allahumma ayqiz qalbi min al-ghaflah",
    francais: "Ô Allah, réveille mon cœur de l'insouciance.",
    religion: "Islam"
  },
  {
    imam: "Rabi ibn Khaytham",
    titre: "La maîtrise de soi",
    arabe: "اللهم أعني على تهذيب نفسي",
    phonetique: "Allahumma a'inni ala tahdhib nafsi",
    francais: "Ô Allah, aide-moi à éduquer et maîtriser mon âme.",
    religion: "Islam"
  },
  {
    imam: "Rabi ibn Khaytham",
    titre: "Le repentir",
    arabe: "اللهم افتح لي باب التوبة الصادقة",
    phonetique: "Allahumma iftah li baba at-tawbati as-sadiqah",
    francais: "Ô Allah, ouvre-moi la porte d'un repentir sincère.",
    religion: "Islam"
  },
  {
    imam: "Rabi ibn Khaytham",
    titre: "La pureté des paroles",
    arabe: "اللهم طهر لساني من الأذى",
    phonetique: "Allahumma tahhir lisani min al-adha",
    francais: "Ô Allah, préserve ma langue des paroles qui blessent.",
    religion: "Islam"
  },
  {
    imam: "Rabi ibn Khaytham",
    titre: "La paix de l'âme",
    arabe: "اللهم ارزق نفسي الطمأنينة",
    phonetique: "Allahumma urzuq nafsi at-tuma'ninah",
    francais: "Ô Allah, accorde à mon âme la tranquillité.",
    religion: "Islam"
  },

  // Malik ibn Dinar
  {
    imam: "Malik ibn Dinar",
    titre: "Le détachement",
    arabe: "اللهم لا تجعل الدنيا أكبر همي",
    phonetique: "Allahumma la taj'al ad-dunya akbara hammi",
    francais: "Ô Allah, ne fais pas de ce monde ma plus grande préoccupation.",
    religion: "Islam"
  },
  {
    imam: "Malik ibn Dinar",
    titre: "Le cœur sincère",
    arabe: "اللهم ارزقني قلباً صادقاً سليماً",
    phonetique: "Allahumma urzuqni qalban sadiqan saliman",
    francais: "Ô Allah, accorde-moi un cœur sincère et pur.",
    religion: "Islam"
  },
  {
    imam: "Malik ibn Dinar",
    titre: "Le pardon",
    arabe: "اللهم اغفر لي وارحمني",
    phonetique: "Allahumma ighfir li warhamni",
    francais: "Ô Allah, pardonne-moi et accorde-moi Ta miséricorde.",
    religion: "Islam"
  },
  {
    imam: "Malik ibn Dinar",
    titre: "La lutte contre l'orgueil",
    arabe: "اللهم أبعد عن قلبي الكبر",
    phonetique: "Allahumma ab'id an qalbi al-kibr",
    francais: "Ô Allah, éloigne l'orgueil de mon cœur.",
    religion: "Islam"
  },
  {
    imam: "Malik ibn Dinar",
    titre: "La lumière intérieure",
    arabe: "اللهم أنر قلبي بنور الهداية",
    phonetique: "Allahumma anir qalbi binur al-hidayah",
    francais: "Ô Allah, illumine mon cœur par la lumière de la guidance.",
    religion: "Islam"
  },

  // Moïse
  {
    imam: "Moïse",
    titre: "Le courage face aux épreuves",
    arabe: "اللهم امنحني القوة لمواجهة الصعاب",
    phonetique: "Allahumma imnahni al-quwwata limuwajahat as-si'ab",
    francais: "Ô Dieu, donne-moi la force d'affronter les difficultés.",
    religion: "Judaïsme, christianisme et islam"
  },
  {
    imam: "Moïse",
    titre: "La confiance en Dieu",
    arabe: "اللهم اجعل قلبي ثابتاً على الإيمان",
    phonetique: "Allahumma ij'al qalbi thabitan ala al-iman",
    francais: "Ô Dieu, rends mon cœur ferme dans la foi.",
    religion: "Judaïsme, christianisme et islam"
  },
  {
    imam: "Moïse",
    titre: "La délivrance",
    arabe: "اللهم افتح لنا أبواب النجاة والرحمة",
    phonetique: "Allahumma iftah lana abwaba an-najati war-rahmah",
    francais: "Ô Dieu, ouvre-nous les portes du salut et de la miséricorde.",
    religion: "Judaïsme, christianisme et islam"
  },
  {
    imam: "Moïse",
    titre: "La parole juste",
    arabe: "اللهم اجعل كلامي صادقاً وحكيماً",
    phonetique: "Allahumma ij'al kalami sadiqan wa hakiman",
    francais: "Ô Dieu, fais que mes paroles soient sincères et sages.",
    religion: "Judaïsme, christianisme et islam"
  },
  {
    imam: "Moïse",
    titre: "La liberté intérieure",
    arabe: "اللهم حرر قلبي من الخوف واليأس",
    phonetique: "Allahumma harrir qalbi min al-khawfi wal-ya's",
    francais: "Ô Dieu, libère mon cœur de la peur et du désespoir.",
    religion: "Judaïsme, christianisme et islam"
  },

  // Jésus
  {
    imam: "Jésus",
    titre: "L'amour du prochain",
    arabe: "اللهم املأ قلبي محبة لكل إنسان",
    phonetique: "Allahumma imla' qalbi mahabbatan likulli insan",
    francais: "Ô Dieu, remplis mon cœur d'amour pour chaque être humain.",
    religion: "Christianisme et islam"
  },
  {
    imam: "Jésus",
    titre: "La miséricorde",
    arabe: "اللهم اجعلني رحيماً بالضعفاء",
    phonetique: "Allahumma ij'alni rahiman bid-du'afa",
    francais: "Ô Dieu, rends-moi miséricordieux envers les plus faibles.",
    religion: "Christianisme et islam"
  },
  {
    imam: "Jésus",
    titre: "Le pardon",
    arabe: "اللهم علمني أن أسامح من أساء إلي",
    phonetique: "Allahumma allimni an usamih man asa'a ilayya",
    francais: "Ô Dieu, apprends-moi à pardonner à ceux qui m'ont blessé.",
    religion: "Christianisme et islam"
  },
  {
    imam: "Jésus",
    titre: "La paix",
    arabe: "اللهم اجعلني سبباً للسلام بين الناس",
    phonetique: "Allahumma ij'alni sababan lis-salami bayna an-nas",
    francais: "Ô Dieu, fais de moi un artisan de paix parmi les êtres humains.",
    religion: "Christianisme et islam"
  },
  {
    imam: "Jésus",
    titre: "La compassion",
    arabe: "اللهم ارزقني قلباً يشعر بآلام الآخرين",
    phonetique: "Allahumma urzuqni qalban yash'uru bi-alam al-akharin",
    francais: "Ô Dieu, accorde-moi un cœur sensible aux souffrances des autres.",
    religion: "Christianisme et islam"
  }
];

// Ces textes sont des compositions originales,
// et non des citations historiques attribuées à ces personnalités.
const operations = invocations.map(invocation => ({
  updateOne: {
    filter: {
      imam: invocation.imam,
      titre: invocation.titre
    },
    update: {
      $setOnInsert: {
        ...invocation,
        origine: "Invocation originale inspirée de thèmes spirituels ; non une citation historique."
      }
    },
    upsert: true
  }
}));

const resultat = db.invocations.bulkWrite(operations);

print("Invocations prévues :", invocations.length);
print("Nouvelles invocations ajoutées :", resultat.upsertedCount);
print("Total des invocations :", db.invocations.countDocuments());
