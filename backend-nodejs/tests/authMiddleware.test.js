
const { test, describe, before } = require("node:test");
const assert = require("node:assert/strict");
const jwt = require("jsonwebtoken");

const SECRET = "secret-de-test-uniquement-pour-les-tests-123456";

process.env.JWT_SECRET = SECRET;

const authMiddleware = require("../middleware/authMiddleware");

function createResponse() {
  return {
    statusCode: null,
    body: null,

    status(code) {
      this.statusCode = code;
      return this;
    },

    json(data) {
      this.body = data;
      return this;
    },
  };
}

function executeMiddleware(authorization) {
  const req = {
    headers: {},
  };

  if (authorization !== undefined) {
    req.headers.authorization = authorization;
  }

  const res = createResponse();
  let nextCalled = false;

  authMiddleware(req, res, () => {
    nextCalled = true;
  });

  return { req, res, nextCalled };
}

describe("Middleware d'authentification JWT", () => {
  let validToken;

  before(() => {
    validToken = jwt.sign(
      {},
      SECRET,
      {
        subject: "user-test-123",
        expiresIn: "1h",
        algorithm: "HS256",
      }
    );
  });

  test("refuse une requête sans jeton", () => {
    const { res, nextCalled } = executeMiddleware();

    assert.equal(res.statusCode, 401);
    assert.equal(res.body.message, "Authentification requise.");
    assert.equal(nextCalled, false);
  });

  test("refuse un en-tête Bearer mal formé", () => {
    const { res, nextCalled } = executeMiddleware(
      "Bearer token texte_en_plus"
    );

    assert.equal(res.statusCode, 401);
    assert.equal(nextCalled, false);
  });

  test("refuse un jeton invalide", () => {
    const { res, nextCalled } = executeMiddleware(
      "Bearer faux-token"
    );

    assert.equal(res.statusCode, 401);
    assert.equal(res.body.message, "Session invalide ou expirée.");
    assert.equal(nextCalled, false);
  });

  test("refuse un jeton signé avec une autre clé", () => {
    const wrongToken = jwt.sign(
      {},
      "une-autre-cle-secrete",
      {
        subject: "user-test-123",
        algorithm: "HS256",
      }
    );

    const { res, nextCalled } = executeMiddleware(
      `Bearer ${wrongToken}`
    );

    assert.equal(res.statusCode, 401);
    assert.equal(nextCalled, false);
  });

  test("refuse un jeton expiré", () => {
    const expiredToken = jwt.sign(
      {},
      SECRET,
      {
        subject: "user-test-123",
        expiresIn: -1,
        algorithm: "HS256",
      }
    );

    const { res, nextCalled } = executeMiddleware(
      `Bearer ${expiredToken}`
    );

    assert.equal(res.statusCode, 401);
    assert.equal(res.body.message, "Session invalide ou expirée.");
    assert.equal(nextCalled, false);
  });

  test("accepte un jeton valide et récupère l'identifiant utilisateur", () => {
    const { req, res, nextCalled } = executeMiddleware(
      `Bearer ${validToken}`
    );

    assert.equal(nextCalled, true);
    assert.equal(req.userId, "user-test-123");
    assert.equal(res.statusCode, null);
  });
});
