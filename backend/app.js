require("dotenv").config();

const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const reservationRoutes = require("./routes/reservations");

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

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
