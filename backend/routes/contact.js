const express = require("express");
const db = require("../db");

const router = express.Router();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post("/", async (req, res) => {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();
    const subject = String(req.body.subject || "").trim();
    const message = String(req.body.message || "").trim();

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: "Please complete all fields before sending." });
    }

    if (!EMAIL_REGEX.test(email)) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }

    if (message.length < 10) {
      return res.status(400).json({
        error: "Please share a little more detail in your message.",
      });
    }

    if (subject.length > 200) {
      return res.status(400).json({ error: "Subject is too long." });
    }

    const result = await db.query(
      `INSERT INTO contact_messages (name, email, subject, message)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, subject, created_at`,
      [name, email, subject, message]
    );

    return res.status(201).json({
      message: "Thank you for reaching out. Your message has been received.",
      contact: result.rows[0],
    });
  } catch (error) {
    console.error("Contact message error:", error);
    return res.status(500).json({ error: "Unable to send your message right now." });
  }
});

module.exports = router;
