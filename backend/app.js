const path = require("path");
const dotenv = require("dotenv");

// Local secrets first (JWT/CORS/PORT), then Neon-pulled vars override DATABASE_URL.
dotenv.config({ path: path.join(__dirname, ".env") });
dotenv.config({ path: path.join(__dirname, "../.env.local"), override: true });

const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const reservationRoutes = require("./routes/reservations");
const contactRoutes = require("./routes/contact");

const app = express();
const PORT = process.env.PORT || 3000;
const corsOrigin = process.env.CORS_ORIGIN || "http://localhost:5173";

app.use(
  cors({
    origin: corsOrigin,
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.send("The Veil server is running.");
});

app.get("/api", (req, res) => {
  res.send("Welcome to THE VEIL API!");
});

app.use("/api/auth", authRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/contact", contactRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
