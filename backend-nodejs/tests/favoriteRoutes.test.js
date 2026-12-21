
const { describe, test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const express = require("express");
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");

const SECRET = "secret-de-test-favoris-uniquement-123456";
process.env.JWT_SECRET = SECRET;

const Favorite = require("../models/Favorite");
const favoriteRoutes = require("../routes/favoriteRoutes");

const USER_ID = "507f1f77bcf86cd799439011";
const OTHER_USER_ID = "507f1f77bcf86cd799439012";
const ITEM_ID = "507f1f77bcf86cd799439013";
const MISSING_ITEM_ID = "000000000000000000000000";

let server;
let baseUrl;
let originalDb;
let originalFind;
let originalCreate;
let originalFindOneAndDelete;

let lastQuery;
let lastCreatedFavorite;
let lastDeleteQuery;
let lastCollectionQuery;
let lastCollectionName;

const imamDocument = {
  _id: new mongoose.Types.ObjectId(ITEM_ID),
  nom: "Personnalité de test",
  biographie: "Biographie de test.",
};

function createToken(userId) {
  return jwt.sign({}, SECRET, {
    subject: userId,
    expiresIn: "1h",
    algorithm: "HS256",
  });
}

function createApp() {
  const app = express();

  app.use(express.json());
  app.use("/api/favorites", favoriteRoutes);

  return app;
}

async function request(path, options = {}, userId = USER_ID) {
  const token = createToken(userId);

  return fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
}

describe("Routes des favoris", () => {
  before(async () => {
    originalDb = mongoose.connection.db;
    originalFind = Favorite.find;
    originalCreate = Favorite.create;
    originalFindOneAndDelete = Favorite.findOneAndDelete;

    mongoose.connection.db = {
      collection(name) {
        assert.ok(["imams", "invocations"].includes(name));

        return {
          async findOne(filter) {
            if (filter._id.toString() === MISSING_ITEM_ID) {
              return null;
            }

            return { _id: filter._id };
          },

          find(filter) {
            lastCollectionName = name;
            lastCollectionQuery = filter;

            return {
              async toArray() {
                const ids = filter._id.$in.map((id) => id.toString());

                if (
                  name === "imams" &&
                  ids.includes(ITEM_ID)
                ) {
                  return [imamDocument];
                }

                return [];
              },
            };
          },
        };
      },
    };

    Favorite.find = (filter) => {
      lastQuery = filter;

      return {
        sort: async () => [
          {
            _id: "favorite-test",
            userId: filter.userId,
            type: "imam",
            itemId: new mongoose.Types.ObjectId(ITEM_ID),
          },
        ],
      };
    };

    Favorite.create = async (data) => {
      lastCreatedFavorite = data;

      return {
        _id: "favorite-created",
        ...data,
      };
    };

    Favorite.findOneAndDelete = async (filter) => {
      lastDeleteQuery = filter;

      return null;
    };

    const app = createApp();

    await new Promise((resolve) => {
      server = app.listen(0, "127.0.0.1", resolve);
    });

    const address = server.address();
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  after(async () => {
    Favorite.find = originalFind;
    Favorite.create = originalCreate;
    Favorite.findOneAndDelete = originalFindOneAndDelete;

    mongoose.connection.db = originalDb;

    if (server) {
      await new Promise((resolve, reject) => {
        server.close((error) => {
          if (error) reject(error);
          else resolve();
        });
      });
    }
  });

  test("récupère uniquement les favoris de l'utilisateur connecté", async () => {
    const response = await request("/api/favorites");

    assert.equal(response.status, 200);
    assert.equal(lastQuery.userId, USER_ID);

    const data = await response.json();

    assert.equal(data.length, 1);
    assert.equal(data[0].userId, USER_ID);
  });

  test("inclut les données de l'élément dans chaque favori", async () => {
    const response = await request("/api/favorites");
    const data = await response.json();

    assert.equal(response.status, 200);
    assert.equal(data[0].item.nom, "Personnalité de test");
    assert.equal(data[0].item.biographie, "Biographie de test.");
    assert.equal(lastCollectionName, "imams");
    assert.deepEqual(
      lastCollectionQuery._id.$in.map((id) => id.toString()),
      [ITEM_ID]
    );
  });

  test("refuse un type de favori invalide", async () => {
    const response = await request("/api/favorites", {
      method: "POST",
      body: JSON.stringify({
        type: "invalide",
        itemId: ITEM_ID,
      }),
    });

    assert.equal(response.status, 400);
  });

  test("refuse un élément qui n'existe pas", async () => {
    const response = await request("/api/favorites", {
      method: "POST",
      body: JSON.stringify({
        type: "imam",
        itemId: MISSING_ITEM_ID,
      }),
    });

    assert.equal(response.status, 404);
  });

  test("associe le nouveau favori à l'utilisateur connecté", async () => {
    const response = await request("/api/favorites", {
      method: "POST",
      body: JSON.stringify({
        type: "invocation",
        itemId: ITEM_ID,
      }),
    });

    assert.equal(response.status, 201);
    assert.equal(lastCreatedFavorite.userId, USER_ID);
    assert.equal(lastCreatedFavorite.type, "invocation");
    assert.equal(lastCreatedFavorite.itemId.toString(), ITEM_ID);
  });

  test("ne supprime pas le favori d'un autre utilisateur", async () => {
    const response = await request(
      "/api/favorites/507f1f77bcf86cd799439014",
      { method: "DELETE" },
      USER_ID
    );

    assert.equal(response.status, 404);
    assert.equal(lastDeleteQuery.userId, USER_ID);
    assert.notEqual(lastDeleteQuery.userId, OTHER_USER_ID);
  });
});
