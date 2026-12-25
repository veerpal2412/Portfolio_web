const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const contactRoutes = require("./routes/contactRoutes");

const app = express();

// ---------- Allowed Frontend Origins ----------
const allowedOrigins = [
  "https://portfolio-web-nu-three-98.vercel.app",
  "http://localhost:5173",
  "http://localhost:3000",
  "http://127.0.0.1:5173",
];

// ---------- Middleware ----------
app.use(
  cors({
    origin: function (origin, callback) {
      // Postman / curl / same-origin requests have no Origin header
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

// Explicit preflight handler (Vercel serverless ke liye)
app.options("*", cors());

app.use(express.json({ limit: "1mb" }));

// ---------- Routes ----------
// Contact API (rate-limit + validation + honeypot sab contactRoutes me hai)
app.use("/api/contact", contactRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("Portfolio Backend is Running!");
});

// ---------- 404 handler ----------
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// ---------- Global error handler ----------
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error("Server error:", err);

  if (err.message && err.message.startsWith("CORS blocked")) {
    return res.status(403).json({
      success: false,
      code: "CORS_BLOCKED",
      message: err.message,
    });
  }

  res.status(500).json({
    success: false,
    code: "SERVER_ERROR",
    message: "Internal server error",
  });
});

// ---------- MongoDB connection ----------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully!");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1);
  });

module.exports = app;