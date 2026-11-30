
const personnes = [
  {
    nom: "Safiyya bint Huyayy",
    surnom: "Mère des croyants (Umm al-Mu'minin)",
    naissance: "Vers 610, dans la région de Médine",
    deces: "Vers 670-672, à Médine",
    pays: "Arabie, région de Khaybar et Médine",
    doctrine: "Islam",
    idee_principale: "La patience, la dignité, la foi et la confiance en Allah.",
    oeuvre_majeure: "Transmission de récits relatifs à la vie du prophète Muhammad ﷺ",
    biographie: "Safiyya bint Huyayy ibn Akhtab est l'une des épouses du prophète Muhammad ﷺ et fait partie des Mères des croyants. Elle est issue de la tribu juive des Banû Nadir et est la fille de Huyayy ibn Akhtab. Après les événements de Khaybar en 628, elle fut affranchie puis épousée par le Prophète, selon les récits traditionnels musulmans. Elle vécut ensuite à Médine au sein de la communauté musulmane. Après le décès du Prophète ﷺ, elle continua à vivre à Médine et transmit des récits concernant sa vie. Son parcours est associé à la patience face aux épreuves, à la dignité et à la foi. Elle demeure une figure importante parmi les femmes de la première communauté musulmane.",
    religion: "Islam",
    invocations: [
      [
        "La patience dans les épreuves",
        "اللهم ارزقني صبرا جميلا وقلبا مطمئنا ونفسا راضية بقضائك",
        "Allahumma-rzuqni sabran jamilan wa qalban mutma'innan wa nafsan radiyatan bi-qada'ika",
        "Ô Allah, accorde-moi une belle patience, un cœur apaisé et une âme satisfaite de Ton décret."
      ],
      [
        "La lumière du cœur",
        "يا رب أنزل على قلبي نورا من رحمتك واملأ صدري سكينة",
        "Ya Rabbi, anzil ala qalbi nuran min rahmatika wamla' sadri sakinatan",
        "Seigneur, fais descendre sur mon cœur une lumière de Ta miséricorde et remplis ma poitrine de sérénité."
      ],
      [
        "La dignité et la force intérieure",
        "اللهم أكرمني بالتقوى وزينني بالحياء وقوني بالإيمان",
        "Allahumma akrimni bit-taqwa wa zayyinni bil-haya' wa qawwini bil-iman",
        "Ô Allah, honore-moi par la piété, embellis-moi par la pudeur et fortifie-moi par la foi."
      ],
      [
        "La guérison des blessures de l'âme",
        "يا رحمن اشف جراح قلبي واغفر زلاتي وأبدل حزني فرحا",
        "Ya Rahman, ishfi jiraha qalbi waghfir zallati wa abdil huzni farahan",
        "Ô Tout Miséricordieux, guéris les blessures de mon cœur, pardonne mes erreurs et remplace ma tristesse par la joie."
      ],
      [
        "La proximité d'Allah",
        "اللهم لا تقطع رجائي من رحمتك ولا تبعد قلبي عن ذكرك",
        "Allahumma la taqta' raja'i min rahmatika wa la tub'id qalbi an dhikrika",
        "Ô Allah, ne coupe jamais mon espoir de Ta miséricorde et n'éloigne pas mon cœur de Ton souvenir."
      ]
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
print("Personnalités prévues :", personnes.length);
print("Invocations prévues :", personnes.length * 5);
print("Total des personnalités :", db.imams.countDocuments());
print("Total des invocations :", db.invocations.countDocuments());

print("\nInvocations de Safiyya :");
printjson(
  db.invocations.find(
    { imam: "Safiyya bint Huyayy" },
    { titre: 1, _id: 0 }
  ).toArray()
);
