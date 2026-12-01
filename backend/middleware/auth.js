const jwt = require("jsonwebtoken");

function readBearerUser(req) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token || !process.env.JWT_SECRET) {
    return null;
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    return {
      id: payload.sub,
      email: payload.email,
    };
  } catch {
    return null;
  }
}

function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const [scheme, token] = header.split(" ");

  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ error: "Please log in to continue." });
  }

  if (!process.env.JWT_SECRET) {
    return res.status(500).json({ error: "Server auth is not configured." });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = {
      id: payload.sub,
      email: payload.email,
    };
    return next();
  } catch {
    return res.status(401).json({ error: "Your session has expired. Please log in again." });
  }
}

/** Attaches req.user when a valid token exists; guests continue without one. */
function optionalAuth(req, res, next) {
  req.user = readBearerUser(req);
  return next();
}

module.exports = { requireAuth, optionalAuth };
