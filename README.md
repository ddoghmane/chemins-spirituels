🌿 Chemins Spirituels
Chemins Spirituels est une application Flutter permettant de découvrir des maîtres spirituels, leurs enseignements, leurs biographies et des invocations issues de différentes traditions.

L'objectif du projet est de favoriser la découverte, la réflexion et la compréhension entre différentes sensibilités spirituelles à travers des figures historiques marquantes.

✨ Fonctionnalités
✅ Consultation de biographies de maîtres spirituels

✅ Invocations associées à chaque personnage

✅ Tradition islamique

✅ Tradition chrétienne

✅ Interface Flutter moderne

✅ Backend Node.js / Express

✅ Base de données MongoDB

✅ Navigation simple et intuitive

🌍 Vision du projet
Chemins Spirituels n'a pas pour objectif de comparer ou d'opposer les traditions.

L'application cherche au contraire à mettre en lumière les enseignements, les aspirations spirituelles et les valeurs de figures reconnues de différentes traditions afin de favoriser la connaissance mutuelle et le dialogue.

📚 Personnages présents

Tradition islamique

Abou Hanifa
Malik ibn Anas
Al-Shafi'i
Ahmad ibn Hanbal
Al-Ghazali
Ibn Arabi
Ibn Ata Allah
Ibn Ajiba
Sahl ibn Abd Allah at-Tustari
Abu Talib al-Makki
Abu al-Qasim al-Junayd
Abu Uthman Sa'id al-Hiri

Tradition chrétienne

Jean le Baptiste
Jean l'Apôtre
Paul de Tarse
Pierre
Augustin d'Hippone
François d'Assise

🛠 Technologies utilisées

Frontend
Flutter
Dart
Material Design

Backend

Node.js
Express.js

Base de données
MongoDB

🔄 Architecture
Flutter
   │
   ▼
Node.js / Express
   │
   ▼
MongoDB
Flutter affiche les données
Express fournit l'API REST
MongoDB stocke les biographies et les invocations

📸 Captures d'écran
## 📸 Captures d'écran

### Accueil

![Accueil](screenshots/home.png)

---

### Ibn Ajiba

![Ibn Ajiba](screenshots/ibn-ajiba.png)

---

### Jean l'Apôtre

![Jean l'Apôtre](screenshots/jean-apotre.png)

🚀 Installation

## 🗄️ Base de données MongoDB

L'application utilise une base MongoDB nommée :

```text
chemins_spirituels
```

Les données sont fournies dans les fichiers :

```text
database/imams.json
database/invocations.json
```

### Importer les données

Créer la base puis importer les collections :

```bash
mongoimport \
--db chemins_spirituels \
--collection imams \
--file database/imams.json \
--jsonArray
```

```bash
mongoimport \
--db chemins_spirituels \
--collection invocations \
--file database/invocations.json \
--jsonArray
```

### Vérifier l'import

```bash
mongosh
```

```javascript
use chemins_spirituels

db.imams.countDocuments()

db.invocations.countDocuments()
```

### Exporter les données

Exporter les collections au format JSON :

```bash
mongoexport \
--db chemins_spirituels \
--collection imams \
--out imams.json
```

```bash
mongoexport \
--db chemins_spirituels \
--collection invocations \
--out invocations.json
```

### Sauvegarde complète

Exporter toute la base :

```bash
mongodump --db chemins_spirituels --out backup
```

Restaurer la sauvegarde :

```bash
mongorestore backup
```


Frontend Flutter
flutter pub get
flutter run

Backend Node.js
cd backend-nodejs
npm install
node server.js

🎯 Objectifs pédagogiques
Ce projet m'a permis de pratiquer :

Flutter
Dart
MongoDB
Node.js
Express
Git et GitHub
API REST
Développement mobile multiplateforme
👨‍💻 Auteur
Daoud Doghmane

Projet personnel réalisé dans le cadre de l'apprentissage du développement full-stack et du développement mobile.

GitHub : https://github.com/ddoghmane

📜 Licence
Projet éducatif et personnel.


## Nouvelles fonctionnalités

### Invocation du jour

L'onglet **Aujourd'hui** propose une invocation quotidienne commune aux utilisateurs pour une même date (référence horaire : `Europe/Paris`). La fiche présente :

- le texte en arabe ;
- la transcription phonétique ;
- la traduction française ;
- l'attribution, la référence et la nature du texte lorsqu'elles sont renseignées dans la base de données ;
- un accès direct à l'ajout ou au retrait de l'invocation dans les favoris.

![Écran Invocation du jour](screenshots/invocation-du-jour.png)

### Maîtres spirituels

L'application permet de parcourir les maîtres spirituels et d'accéder à leurs fiches.

![Liste des maîtres spirituels](screenshots/cheikhs.png)

### Favoris personnels

Les utilisateurs connectés peuvent enregistrer des maîtres spirituels et des invocations dans leurs favoris. Les favoris sont associés au compte et conservés côté serveur : ils restent disponibles après déconnexion puis reconnexion.

Les filtres **Tous**, **Cheikhs** et **Invocations** permettent de retrouver facilement les éléments enregistrés. Une étoile permet d'ajouter ou de retirer un favori.

<p align="center">
  <img src="screenshots/favoris-cheikhs.png" alt="Favoris : maîtres spirituels" width="48%">
  <img src="screenshots/favoris-invocations.png" alt="Favoris : invocations" width="48%">
</p>
