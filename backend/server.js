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

// ⚠️ app.options("*", cors()) REMOVED:
// Express 5 (path-to-regexp v8) me "*" invalid hai aur Vercel pe PathError deta hai.
// Upar wala cors() middleware preflight OPTIONS already handle karta hai.

app.use(express.json({ limit: "1mb" }));

// ---------- Routes ----------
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

// ---------- MongoDB connection (serverless-safe) ----------
let isConnected = false;

const connectDB = async () => {
  if (isConnected) return;
  if (!process.env.MONGO_URI) {
    console.warn("MONGO_URI not set — skipping DB connection");
    return;
  }
  try {
    await mongoose.connect(process.env.MONGO_URI);
    isConnected = true;
    console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    // Vercel pe process.exit(1) mat karo — warna function crash ho jayega
  }
};

connectDB();

// Local pe hi listen karo; Vercel exported app ko directly invoke karta hai
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

module.exports = app;