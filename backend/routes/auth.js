const crypto = require("crypto");
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../db");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const RESET_TOKEN_HOURS = 1;

function hashResetToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function createToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

function publicUser(row) {
  return {
    id: row.id,
    email: row.email,
    firstName: row.first_name || "",
    lastName: row.last_name || "",
    phone: row.phone || "",
  };
}

router.post("/register", async (req, res) => {
  try {
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();
    const password = String(req.body.password || "");

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      return res.status(400).json({
        error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`,
      });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ error: "Server auth is not configured." });
    }

    const existing = await db.query(
      "SELECT id FROM users WHERE email = $1",
      [email]
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({ error: "An account with that email already exists." });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const result = await db.query(
      `INSERT INTO users (email, password_hash)
       VALUES ($1, $2)
       RETURNING id, email, first_name, last_name, phone`,
      [email, passwordHash]
    );

    const user = publicUser(result.rows[0]);
    const token = createToken(user);

    return res.status(201).json({ token, user });
  } catch (error) {
    console.error("Register error:", error);
    return res.status(500).json({ error: "Unable to create account right now." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();
    const password = String(req.body.password || "");

    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required." });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ error: "Server auth is not configured." });
    }

    const result = await db.query(
      "SELECT id, email, password_hash, first_name, last_name, phone FROM users WHERE email = $1",
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const row = result.rows[0];
    const matches = await bcrypt.compare(password, row.password_hash);

    if (!matches) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    const user = publicUser(row);
    const token = createToken(user);

    return res.json({ token, user });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ error: "Unable to sign in right now." });
  }
});

router.post("/forgot-password", async (req, res) => {
  try {
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();

    if (!email || !EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }

    const result = await db.query(
      "SELECT id FROM users WHERE email = $1",
      [email]
    );

    // Always return the same shape so we don't reveal whether the email exists.
    const genericMessage =
      "If that email is registered, you can continue and choose a new password.";

    if (result.rows.length === 0) {
      return res.json({ message: genericMessage, resetToken: null });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");
    const resetTokenHash = hashResetToken(resetToken);
    const expiresAt = new Date(Date.now() + RESET_TOKEN_HOURS * 60 * 60 * 1000);

    await db.query(
      `UPDATE users
       SET reset_token_hash = $1, reset_token_expires = $2
       WHERE id = $3`,
      [resetTokenHash, expiresAt.toISOString(), result.rows[0].id]
    );

    // No email provider in this project yet — return the token so the UI can
    // open the reset page. A production app would email a link instead.
    return res.json({
      message: genericMessage,
      resetToken,
    });
  } catch (error) {
    console.error("Forgot password error:", error);
    return res.status(500).json({ error: "Unable to start password reset right now." });
  }
});

router.post("/reset-password", async (req, res) => {
  try {
    const token = String(req.body.token || "").trim();
    const password = String(req.body.password || "");

    if (!token) {
      return res.status(400).json({ error: "Reset link is missing or invalid." });
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
      return res.status(400).json({
        error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`,
      });
    }

    const tokenHash = hashResetToken(token);
    const result = await db.query(
      `SELECT id
       FROM users
       WHERE reset_token_hash = $1
         AND reset_token_expires IS NOT NULL
         AND reset_token_expires > NOW()`,
      [tokenHash]
    );

    if (result.rows.length === 0) {
      return res.status(400).json({
        error: "This reset link is invalid or has expired. Request a new one.",
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    await db.query(
      `UPDATE users
       SET password_hash = $1,
           reset_token_hash = NULL,
           reset_token_expires = NULL
       WHERE id = $2`,
      [passwordHash, result.rows[0].id]
    );

    return res.json({ message: "Password updated. You can sign in now." });
  } catch (error) {
    console.error("Reset password error:", error);
    return res.status(500).json({ error: "Unable to reset password right now." });
  }
});

router.get("/me", requireAuth, async (req, res) => {
  try {
    const result = await db.query(
      "SELECT id, email, first_name, last_name, phone FROM users WHERE id = $1",
      [req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Account not found." });
    }

    return res.json({ user: publicUser(result.rows[0]) });
  } catch (error) {
    console.error("Get profile error:", error);
    return res.status(500).json({ error: "Unable to load account." });
  }
});

router.patch("/me", requireAuth, async (req, res) => {
  try {
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();
    const firstName = String(req.body.firstName || "").trim();
    const lastName = String(req.body.lastName || "").trim();
    const phone = String(req.body.phone || "").trim();
    const password = String(req.body.password || "");

    if (!email) {
      return res.status(400).json({ error: "Email is required." });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }

    if (password && password.length < MIN_PASSWORD_LENGTH) {
      return res.status(400).json({
        error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`,
      });
    }

    const existing = await db.query(
      "SELECT id FROM users WHERE email = $1 AND id <> $2",
      [email, req.user.id]
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({ error: "That email is already in use." });
    }

    let result;
    if (password) {
      const passwordHash = await bcrypt.hash(password, 10);
      result = await db.query(
        `UPDATE users
         SET email = $1, first_name = $2, last_name = $3, phone = $4, password_hash = $5
         WHERE id = $6
         RETURNING id, email, first_name, last_name, phone`,
        [email, firstName || null, lastName || null, phone || null, passwordHash, req.user.id]
      );
    } else {
      result = await db.query(
        `UPDATE users
         SET email = $1, first_name = $2, last_name = $3, phone = $4
         WHERE id = $5
         RETURNING id, email, first_name, last_name, phone`,
        [email, firstName || null, lastName || null, phone || null, req.user.id]
      );
    }

    const user = publicUser(result.rows[0]);
    const token = createToken(user);

    return res.json({ token, user });
  } catch (error) {
    console.error("Update profile error:", error);
    return res.status(500).json({ error: "Unable to update account." });
  }
});

module.exports = router;
