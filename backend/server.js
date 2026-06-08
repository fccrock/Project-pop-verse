// server.js
const express = require("express");
const cors = require("cors");
const { PORT, NODE_ENV } = require("./config");
const tmdbRoutes = require("./routes/tmdb");

const app = express();

// ── Middleware ──────────────────────────────────────────────────────────────────
app.use(cors({
  // In production, replace * with your actual frontend origin
  origin: NODE_ENV === "production" ? "https://your-frontend-domain.com" : "*",
}));
app.use(express.json());

// ── Routes ──────────────────────────────────────────────────────────────────────
app.get("/", (_req, res) => {
  res.json({ message: "PopCultureHub API is running" });
});

app.use("/api", tmdbRoutes);

// ── 404 handler ─────────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// ── Global error handler ─────────────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
  console.log(`[server] PopCultureHub API running on http://localhost:${PORT}`);
  console.log(`[server] Environment: ${NODE_ENV}`);
});
