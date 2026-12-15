# 🌿 Chemins Spirituels

**Une application mobile Flutter consacrée à la découverte des maîtres spirituels, de leurs biographies et de leurs enseignements.**

Chemins Spirituels est un projet personnel full-stack qui associe une application mobile Flutter à une API REST Node.js et une base de données MongoDB.

L'application permet de découvrir des personnalités issues notamment des traditions islamiques et chrétiennes, de consulter leurs biographies et de retrouver des invocations.

Le projet met l'accent sur la découverte, la réflexion et la connaissance mutuelle, sans chercher à opposer les traditions.

---

## ✨ Aperçu de l'application

### La nouvelle interface — décembre 2026

La refonte visuelle a donné à l'application une identité plus affirmée : thème sombre, nuances de vert profond, accents dorés, cartes arrondies et navigation simplifiée.

<p align="center">
  <img src="screenshots/refonte-interface.png" alt="Nouvelle interface de Chemins Spirituels" width="90%">
</p>

### Les écrans de l'application

Les captures précédentes sont conservées afin de montrer les différentes étapes de réalisation du projet.

<p align="center">
  <img src="screenshots/home.png" alt="Ancien écran d'accueil" width="45%">
  <img src="screenshots/cheikhs.png" alt="Liste des maîtres spirituels" width="45%">
</p>

<p align="center">
  <img src="screenshots/ibn-ajiba.png" alt="Biographie d'Ibn Ajiba" width="45%">
  <img src="screenshots/jean-apotre.png" alt="Biographie de Jean l'Apôtre" width="45%">
</p>

<p align="center">
  <img src="screenshots/invocation-du-jour.png" alt="Invocation du jour" width="45%">
  <img src="screenshots/favoris-cheikhs.png" alt="Favoris des maîtres spirituels" width="45%">
</p>

<p align="center">
  <img src="screenshots/favoris-invocations.png" alt="Favoris des invocations" width="45%">
</p>

---

## 🚀 Fonctionnalités

### Découverte des maîtres spirituels

- Consultation des fiches de maîtres spirituels disponibles dans la base de données.
- Accès aux biographies et aux informations associées.
- Découverte de figures issues de différentes traditions spirituelles.

### Invocations

- Consultation des invocations.
- Affichage du texte arabe lorsqu'il est disponible.
- Transcription phonétique et traduction française.
- Accès à l'invocation du jour.

### Invocation du jour

- Une invocation commune aux utilisateurs pour une même journée.
- Sélection basée sur la date de référence `Europe/Paris`.
- Affichage des informations et références disponibles.
- Possibilité d'ajouter l'invocation aux favoris.

### Recherche

- Recherche de maîtres spirituels et d'invocations.
- Recherche centralisée via l'API REST.
- Gestion des résultats et des erreurs côté Flutter.

### Authentification et favoris

- Création d'un compte et connexion.
- Authentification par jeton JWT.
- Stockage sécurisé du jeton côté Flutter.
- Ajout et suppression de favoris.
- Favoris associés au compte utilisateur et conservés côté serveur.
- Séparation des favoris entre les différents comptes.

---

## 🛠️ Technologies utilisées

| Domaine | Technologies |
|---|---|
| Application mobile | Flutter, Dart |
| Interface | Material Design |
| Requêtes HTTP | package `http` |
| Stockage sécurisé | `flutter_secure_storage` |
| Backend | Node.js, Express 5 |
| Base de données | MongoDB, Mongoose |
| Authentification | JSON Web Token (JWT) |
| Hachage des mots de passe | bcryptjs |
| Sécurité HTTP | Helmet, CORS, express-rate-limit |
| Tests | flutter_test, Node.js Test Runner |

---

## 🏗️ Architecture

L'application suit une architecture séparant le frontend mobile, le backend et la base de données.

```text
Chemins Spirituels
│
├── Application Flutter
│   ├── Pages et navigation
│   ├── Services API
│   ├── Authentification
│   ├── Recherche
│   ├── Favoris
│   └── Stockage sécurisé du JWT
│
├── Backend Node.js / Express
│   ├── Routes API
│   ├── Authentification JWT
│   ├── Middleware de sécurité
│   ├── Gestion des favoris
│   └── Recherche
│
└── MongoDB
    ├── imams
    ├── invocations
    ├── users
    └── favorites
```

Flutter communique avec le backend au moyen de requêtes HTTP. Express traite les requêtes, vérifie les autorisations et échange avec MongoDB via Mongoose.

---

## 🔐 Sécurité

Plusieurs mécanismes ont été intégrés au backend :

- Hachage des mots de passe avec bcryptjs.
- Authentification JWT avec vérification de l'algorithme HS256.
- Middleware protégeant les routes privées.
- Limitation du nombre de tentatives sur les routes d'inscription et de connexion.
- Protection des en-têtes HTTP avec Helmet.
- Restriction des origines autorisées avec CORS.
- Isolation des favoris par utilisateur.
- Configuration des secrets dans des variables d'environnement.

---

## 📁 Organisation du projet

```text
mon_premier_flutter/
│
├── lib/
│   ├── pages/
│   └── services/
│
├── test/
│
├── backend-nodejs/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── app.js
│   ├── server.js
│   └── package.json
│
├── database/
│   ├── imams.json
│   └── invocations.json
│
├── screenshots/
│
├── pubspec.yaml
└── README.md
```

---

## ⚙️ Installation et lancement

### Prérequis

- Flutter SDK et Dart.
- Node.js et npm.
- MongoDB.
- Git.

### 1. Récupérer le projet

```bash
git clone https://github.com/ddoghmane/chemins-spirituels.git

cd chemins-spirituels
```

### 2. Installer les dépendances Flutter

À la racine du projet :

```bash
flutter pub get
```

### 3. Configurer MongoDB

Démarrer MongoDB, puis importer les données initiales depuis la racine du projet :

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

### 4. Configurer le backend

```bash
cd backend-nodejs
npm install
```

Créer un fichier `.env` dans `backend-nodejs/` :

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/chemins_spirituels
JWT_SECRET=remplacer_par_un_secret_long_et_aleatoire
```

Générer un secret aléatoire avec :

```bash
openssl rand -base64 32
```

Utiliser le résultat comme valeur de `JWT_SECRET`.

**Important :** le fichier `.env` contient des informations sensibles. Il ne doit jamais être publié sur GitHub.

### 5. Démarrer le backend

Depuis `backend-nodejs/` :

```bash
npm start
```

L'API est disponible par défaut à l'adresse :

```text
http://localhost:3000
```

### 6. Lancer l'application Flutter

Dans un second terminal, revenir à la racine :

```bash
cd chemins-spirituels

flutter run
```

La configuration actuelle de l'API est définie dans :

```text
lib/services/api_config.dart
```

L'adresse `http://localhost:3000/api` convient à un environnement où l'application peut accéder au serveur sur cette adresse. Pour un appareil physique ou certains émulateurs, il faut adapter l'adresse à l'environnement d'exécution.

---

## 🔌 Principales routes API

| Méthode | Route | Description |
|---|---|---|
| GET | `/api/imams` | Liste des maîtres spirituels |
| GET | `/api/imams/:nom` | Détail d'un maître spirituel |
| GET | `/api/invocations` | Liste des invocations |
| GET | `/api/invocations/sheikh/:nom` | Invocations associées à un maître |
| GET | `/api/invocation-du-jour` | Invocation du jour |
| GET | `/api/search?q=...` | Recherche |
| POST | `/api/auth/register` | Création d'un compte |
| POST | `/api/auth/login` | Connexion |
| GET | `/api/auth/me` | Informations du compte connecté |
| GET | `/api/favorites` | Liste des favoris |
| POST | `/api/favorites` | Ajout d'un favori |
| DELETE | `/api/favorites/:id` | Suppression d'un favori |

Les routes d'authentification et de favoris utilisent les mécanismes de protection prévus par le backend.

---

## 🧪 Tests et qualité du code

### Application Flutter

Depuis la racine :

```bash
flutter analyze
```

```bash
flutter test
```

### Backend Node.js

Depuis `backend-nodejs/` :

```bash
npm test
```

Le backend utilise le module de test natif de Node.js (`node:test`).

Les tests couvrent notamment l'authentification, le middleware JWT et la gestion des favoris.

---

## 🎯 Compétences développées

Ce projet m'a permis de pratiquer et de renforcer mes compétences en :

- Développement mobile avec Flutter et Dart.
- Développement backend avec Node.js et Express.
- Conception et utilisation d'une API REST.
- Modélisation et manipulation de données MongoDB.
- Authentification et autorisation avec JWT.
- Sécurisation des mots de passe et des routes.
- Gestion des données propres à chaque utilisateur.
- Tests automatisés frontend et backend.
- Gestion de versions avec Git et GitHub.
- Organisation d'un projet full-stack.

---

## 🔮 Améliorations futures

- Enrichissement du contenu des biographies et des invocations.
- Amélioration des performances de recherche.
- Mise en place de pagination sur les listes volumineuses.
- Extension de la couverture des tests.
- Amélioration continue de l'expérience mobile.

---

## 👨‍💻 Auteur

**Daoud Doghmane**

Développeur Fullstack — Flutter, Dart, TypeScript, React, Node.js et SQL.

GitHub : [@ddoghmane](https://github.com/ddoghmane)

Projet personnel réalisé dans le cadre de mon apprentissage du développement mobile et full-stack.

---

## 📜 Licence

Projet personnel et pédagogique. Aucune licence open source n'est définie pour le moment.
