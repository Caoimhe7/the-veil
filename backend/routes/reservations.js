const express = require("express");
const db = require("../db");
const { optionalAuth, requireAuth } = require("../middleware/auth");

const router = express.Router();

router.get("/mine", requireAuth, async (req, res) => {
  try {
    const result = await db.query(
      `SELECT id, first_name, last_name, email, phone, guests,
              booking_date, booking_time, special_requests, created_at
       FROM reservations
       WHERE user_id = $1
       ORDER BY booking_date DESC, booking_time DESC`,
      [req.user.id]
    );

    return res.json({ reservations: result.rows });
  } catch (error) {
    console.error("List reservations error:", error);
    return res.status(500).json({ error: "Unable to load reservations." });
  }
});

router.post("/", optionalAuth, async (req, res) => {
  try {
    const firstName = String(req.body.firstName || "").trim();
    const lastName = String(req.body.lastName || "").trim();
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();
    const phone = String(req.body.phone || "").trim();
    const guests = Number(req.body.guests);
    const bookingDate = String(req.body.bookingDate || "").trim();
    const bookingTime = String(req.body.bookingTime || "").trim();
    const specialRequests = String(req.body.specialRequests || "").trim();

    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !bookingDate ||
      !bookingTime ||
      !guests
    ) {
      return res.status(400).json({ error: "Please complete all required booking fields." });
    }

    if (!Number.isInteger(guests) || guests < 1) {
      return res.status(400).json({ error: "Number of guests must be at least 1." });
    }

    const userId = req.user?.id || null;

    const result = await db.query(
      `INSERT INTO reservations
        (user_id, first_name, last_name, email, phone, guests, booking_date, booking_time, special_requests)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id, first_name, last_name, email, phone, guests,
                 booking_date, booking_time, special_requests, created_at`,
      [
        userId,
        firstName,
        lastName,
        email,
        phone,
        guests,
        bookingDate,
        bookingTime,
        specialRequests || null,
      ]
    );

    return res.status(201).json({
      reservation: result.rows[0],
      guest: !userId,
    });
  } catch (error) {
    console.error("Create reservation error:", error);
    return res.status(500).json({ error: "Unable to save reservation right now." });
  }
});

router.patch("/:id", requireAuth, async (req, res) => {
  try {
    const reservationId = Number(req.params.id);
    if (!Number.isInteger(reservationId) || reservationId < 1) {
      return res.status(400).json({ error: "Invalid reservation id." });
    }

    const firstName = String(req.body.firstName || "").trim();
    const lastName = String(req.body.lastName || "").trim();
    const email = String(req.body.email || "")
      .trim()
      .toLowerCase();
    const phone = String(req.body.phone || "").trim();
    const guests = Number(req.body.guests);
    const bookingDate = String(req.body.bookingDate || "").trim();
    const bookingTime = String(req.body.bookingTime || "").trim();
    const specialRequests = String(req.body.specialRequests || "").trim();

    if (
      !firstName ||
      !lastName ||
      !email ||
      !phone ||
      !bookingDate ||
      !bookingTime ||
      !guests
    ) {
      return res.status(400).json({ error: "Please complete all required booking fields." });
    }

    if (!Number.isInteger(guests) || guests < 1) {
      return res.status(400).json({ error: "Number of guests must be at least 1." });
    }

    const result = await db.query(
      `UPDATE reservations
       SET first_name = $1,
           last_name = $2,
           email = $3,
           phone = $4,
           guests = $5,
           booking_date = $6,
           booking_time = $7,
           special_requests = $8
       WHERE id = $9 AND user_id = $10
       RETURNING id, first_name, last_name, email, phone, guests,
                 booking_date, booking_time, special_requests, created_at`,
      [
        firstName,
        lastName,
        email,
        phone,
        guests,
        bookingDate,
        bookingTime,
        specialRequests || null,
        reservationId,
        req.user.id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Reservation not found." });
    }

    return res.json({ reservation: result.rows[0] });
  } catch (error) {
    console.error("Update reservation error:", error);
    return res.status(500).json({ error: "Unable to update reservation right now." });
  }
});

router.delete("/:id", requireAuth, async (req, res) => {
  try {
    const reservationId = Number(req.params.id);
    if (!Number.isInteger(reservationId) || reservationId < 1) {
      return res.status(400).json({ error: "Invalid reservation id." });
    }

    const result = await db.query(
      `DELETE FROM reservations
       WHERE id = $1 AND user_id = $2
       RETURNING id`,
      [reservationId, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Reservation not found." });
    }

    return res.json({ ok: true, id: reservationId });
  } catch (error) {
    console.error("Delete reservation error:", error);
    return res.status(500).json({ error: "Unable to cancel reservation right now." });
  }
});

module.exports = router;
