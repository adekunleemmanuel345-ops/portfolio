try { process.loadEnvFile(); } catch {}
// ============================================================
// server.js - a tiny Node + Express backend.
// It does 3 jobs:
//   1. Serves images from /public/images   -> /images/avatar.svg
//   2. Serves portfolio data as JSON        -> /api/profile, /api/projects
//   3. Receives contact form messages       -> POST /api/contact
// ============================================================
const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 5000;

// Paths to our "database" files (plain JSON files - perfect for learning)
const DATA_FILE = path.join(__dirname, "data", "portfolio.json");
const MESSAGES_FILE = path.join(__dirname, "data", "messages.json");

// ---------- Middleware (code that runs on every request) ----------
app.use(cors());          // lets the React app (another port) call this server
app.use(express.json());  // lets us read JSON sent in a request body

// Anything inside /public becomes reachable by URL:
// public/images/avatar.svg  ->  http://localhost:5000/images/avatar.svg
app.use(express.static(path.join(__dirname, "public")));

// Helper: read the JSON file fresh each time (so edits show up instantly)
const readData = () => JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));

// ---------- API routes ----------
// GET /api/profile -> name, bio, socials, skills, experience
app.get("/api/profile", (req, res) => {
  const { profile, skills, experience } = readData();
  res.json({ profile, skills, experience });
});

// GET /api/projects -> list of projects (optional ?tag=React filter)
app.get("/api/projects", (req, res) => {
  const { projects } = readData();
  const { tag } = req.query; // e.g. /api/projects?tag=React
  res.json(tag ? projects.filter((p) => p.tags.includes(tag)) : projects);
});

// POST /api/contact -> saves a message sent from the contact form
app.post("/api/contact", (req, res) => {
  const { name, email, message } = req.body;

  // Never trust the browser: always validate on the server too!
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please fill in every field." });
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    return res.status(400).json({ error: "That email address looks invalid." });
  }

  // Load old messages (or start empty), add the new one, save back
  const old = fs.existsSync(MESSAGES_FILE)
    ? JSON.parse(fs.readFileSync(MESSAGES_FILE, "utf-8"))
    : [];
  old.push({ name, email, message, date: new Date().toISOString() });
  fs.writeFileSync(MESSAGES_FILE, JSON.stringify(old, null, 2));

  res.status(201).json({ ok: true });
});

app.listen(PORT, () => console.log("API running on http://localhost:" + PORT));
