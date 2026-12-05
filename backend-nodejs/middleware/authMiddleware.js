const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  const authorization = req.headers.authorization;

  // Vérifier strictement le format Bearer <token>.
  const match = authorization?.match(/^Bearer ([^\s]+)$/i);

  if (!match) {
    return res.status(401).json({
      message: "Authentification requise.",
    });
  }

  const token = match[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });

    if (
      typeof decoded !== "object" ||
      typeof decoded.sub !== "string" ||
      !decoded.sub
    ) {
      return res.status(401).json({
        message: "Jeton invalide.",
      });
    }

    req.userId = decoded.sub;

    return next();
  } catch (error) {
    return res.status(401).json({
      message: "Session invalide ou expirée.",
    });
  }
}

module.exports = authMiddleware;
