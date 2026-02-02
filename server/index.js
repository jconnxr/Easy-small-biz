import express from "express";
import cors from "cors";
import Database from "better-sqlite3";
import fs from "fs";
import path from "path";
import archiver from "archiver";
import aiRoutes from "./routes/ai.js";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());
app.use("/api/ai", aiRoutes);

/* ---------------- DATABASE ---------------- */

const db = new Database("./data.db");

// Ensure tables exist
db.exec(`
CREATE TABLE IF NOT EXISTS business (
  id TEXT PRIMARY KEY,
  name TEXT,
  website_type TEXT,
  complexity TEXT,
  value_statement TEXT,
  onboarding_data TEXT
);

CREATE TABLE IF NOT EXISTS website (
  business_id TEXT PRIMARY KEY,
  content TEXT
);
`);

console.log("Database ready");

/* ---------------- API ROUTES ---------------- */

// Fetch website (Editor load)
app.get("/api/website/:businessId", (req, res) => {
  const { businessId } = req.params;
  const website = db
    .prepare("SELECT * FROM website WHERE business_id = ?")
    .get(businessId);

  const business = db
    .prepare("SELECT * FROM business WHERE id = ?")
    .get(businessId);

  res.json({
    business,
    website: website
      ? { content: JSON.parse(website.content) }
      : null,
  });
});

// Update business (Onboarding)
app.post("/api/business/:businessId", (req, res) => {
  const { businessId } = req.params;
  const data = req.body;

  db.prepare(`
    INSERT INTO business (id, name, website_type, complexity, value_statement, onboarding_data)
    VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(id) DO UPDATE SET
      name=excluded.name,
      website_type=excluded.website_type,
      complexity=excluded.complexity,
      value_statement=excluded.value_statement,
      onboarding_data=excluded.onboarding_data
  `).run(
    businessId,
    data.name || "",
    data.website_type || "",
    data.complexity || "",
    data.value_statement || "",
    JSON.stringify(data.onboarding_data || {})
  );

  res.json({ success: true });
});

// Create website row
app.post("/api/website/generate/:businessId", (req, res) => {
  const { businessId } = req.params;

  db.prepare(`
    INSERT OR IGNORE INTO website (business_id, content)
    VALUES (?, ?)
  `).run(businessId, JSON.stringify({}));

  res.json({ success: true });
});

// Save website content (Editor + Onboarding)
app.post("/api/website/:businessId", (req, res) => {
  const { businessId } = req.params;

  db.prepare(`
    UPDATE website SET content = ?
    WHERE business_id = ?
  `).run(JSON.stringify(req.body), businessId);

  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`API server running on port ${PORT}`);
});
