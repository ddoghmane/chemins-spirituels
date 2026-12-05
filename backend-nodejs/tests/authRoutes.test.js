
const { describe, test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const authRoutes = require("../routes/authRoutes");

const SECRET = "secret-test-auth-routes-123456";
process.env.JWT_SECRET = SECRET;

const USER_ID = "507f1f77bcf86cd799439011";
const EMAIL = "test@example.com";
const PASSWORD = "mot-de-passe-test-123";

let server;
let baseUrl;

let originalFindOne;
let originalCreate;
let originalFindById;

let lastFindOne;
let lastCreatedUser;
let lastFindById;

let fakeUser = null;

function createApp() {
  const app = express();

  app.use(express.json());
  app.use("/api/auth", authRoutes);

  return app;
}

async function request(path, options = {}) {
  return fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
}

describe("Routes d'authentification", () => {
  before(async () => {
    originalFindOne = User.findOne;
    originalCreate = User.create;
    originalFindById = User.findById;

    User.findOne = (filter) => {
      lastFindOne = filter;

      const result =
        fakeUser && fakeUser.email === filter.email ? fakeUser : null;

      const query = Promise.resolve(result);

      query.select = async () => result;

      return query;
    };

    User.create = async (data) => {
      lastCreatedUser = data;

      return {
        _id: USER_ID,
        email: data.email,
      };
    };

    User.findById = (id) => {
      lastFindById = id;

      return {
        select: async () => ({
          _id: USER_ID,
          email: EMAIL,
          createdAt: new Date("2026-01-01"),
        }),
      };
    };

    const app = createApp();

    await new Promise((resolve) => {
      server = app.listen(0, "127.0.0.1", resolve);
    });

    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  after(async () => {
    User.findOne = originalFindOne;
    User.create = originalCreate;
    User.findById = originalFindById;

    if (server) {
      await new Promise((resolve, reject) => {
        server.close((error) => {
          if (error) reject(error);
          else resolve();
        });
      });
    }
  });

  test("refuse une adresse e-mail invalide", async () => {
    const response = await request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        email: "adresse-invalide",
        password: PASSWORD,
      }),
    });

    assert.equal(response.status, 400);
  });

  test("refuse un mot de passe trop court", async () => {
    const response = await request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        email: EMAIL,
        password: "court",
      }),
    });

    assert.equal(response.status, 400);
  });

  test("crée un compte avec un e-mail normalisé", async () => {
    fakeUser = null;

    const response = await request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        email: "  TEST@EXAMPLE.COM ",
        password: PASSWORD,
      }),
    });

    assert.equal(response.status, 201);
    assert.equal(lastFindOne.email, EMAIL);
    assert.equal(lastCreatedUser.email, EMAIL);
    assert.notEqual(lastCreatedUser.password, PASSWORD);

    const data = await response.json();

    assert.ok(data.token);
    assert.equal(data.user.email, EMAIL);

    const decoded = jwt.verify(data.token, SECRET);

    assert.equal(decoded.sub, USER_ID);
  });

  test("refuse une adresse e-mail déjà utilisée", async () => {
    fakeUser = {
      _id: USER_ID,
      email: EMAIL,
      password: "hash-test",
    };

    const response = await request("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        email: EMAIL,
        password: PASSWORD,
      }),
    });

    assert.equal(response.status, 409);
  });

  test("refuse la connexion avec un mauvais mot de passe", async () => {
    fakeUser = {
      _id: USER_ID,
      email: EMAIL,
      password: "$2b$12$hash-invalide-pour-le-test",
    };

    const response = await request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: EMAIL,
        password: "mauvais-mot-de-passe",
      }),
    });

    assert.equal(response.status, 401);
  });

  test("refuse la connexion d'un utilisateur inconnu", async () => {
    fakeUser = null;

    const response = await request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: "inconnu@example.com",
        password: PASSWORD,
      }),
    });

    assert.equal(response.status, 401);
  });

  test("refuse la connexion sans mot de passe", async () => {
    const response = await request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: EMAIL,
      }),
    });

    assert.equal(response.status, 400);
  });

  test("récupère le profil de l'utilisateur connecté", async () => {
    const token = jwt.sign({}, SECRET, {
      subject: USER_ID,
      expiresIn: "1h",
      algorithm: "HS256",
    });

    const response = await request("/api/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    assert.equal(response.status, 200);
    assert.equal(lastFindById.toString(), USER_ID);

    const data = await response.json();

    assert.equal(data.user.email, EMAIL);
  });

  test("refuse l'accès au profil sans authentification", async () => {
    const response = await request("/api/auth/me");

    assert.equal(response.status, 401);
  });
});
