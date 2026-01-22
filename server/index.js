import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";
import db from "./db.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

function requireFields(body, fields) {
  for (const field of fields) {
    if (!body[field]) {
      return field;
    }
  }
  return null;
}

app.use(morgan("dev"));

const now = () => new Date().toISOString();

const buildWebsiteContent = (business) => {
  const action =
    business.desired_action === "request_appointment"
      ? "Request an Appointment"
      : "Call Us";

  return {
    hero: {
      businessName: business.name,
      valueStatement:
        business.value_statement ||
        `Trusted ${business.type} services tailored to your needs.`,
      primaryCta: action
    },
    services:
      business.services?.length > 0
        ? business.services
        : [
            { title: "Service One", description: "Describe your core service." },
            { title: "Service Two", description: "Highlight a key offering." },
            { title: "Service Three", description: "Share a popular option." }
          ],
    howItWorks: [
      "Tell us what you need.",
      "We confirm details and timing.",
      "We deliver great service."
    ],
    trust: [
      "Locally owned and operated.",
      "Friendly team with real experience.",
      "Focused on quick response times."
    ],
    primaryConversion: {
      type:
        business.desired_action === "request_appointment"
          ? "booking"
          : "contact"
    },
    footer: {
      phone: business.phone || "555-123-4567",
      hours: business.hours || "Mon-Fri 9am - 5pm",
      location: business.location || "123 Main St, Your City"
    }
  };
};

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/business", (req, res) => {
  const { name, type } = req.body;

  const missingField = requireFields(req.body, ["name", "type"]);
  if (missingField) {
    return res.status(400).json({
      error: `${missingField} is required.`,
    });
  }
  

  const insert = db.prepare(
    `
    INSERT INTO business (name, type, created_at)
    VALUES (?, ?, ?)
  `
  );
  const result = insert.run(name, type, now());

  db.prepare(
    `
    INSERT INTO crm_record (business_id, priority, last_activity)
    VALUES (?, ?, ?)
  `
  ).run(result.lastInsertRowid, "usage", now());

  res.status(201).json({ id: result.lastInsertRowid, name, type });
});

app.put("/api/business/:id", (req, res) => {
  const { id } = req.params;
  const {
    name,
    type,
    contact_method,
    desired_action,
    phone,
    hours,
    location,
    value_statement,
    services,
    logo_url
  } = req.body;

  const existing = db.prepare("SELECT * FROM business WHERE id = ?").get(id);
  if (!existing) {
    return res.status(404).json({ error: "Business not found." });
  }

  db.prepare(
    `
    UPDATE business
    SET name = ?,
        type = ?,
        contact_method = ?,
        desired_action = ?,
        phone = ?,
        hours = ?,
        location = ?,
        value_statement = ?,
        services = ?,
        logo_url = ?
    WHERE id = ?
  `
  ).run(
    name ?? existing.name,
    type ?? existing.type,
    contact_method ?? existing.contact_method,
    desired_action ?? existing.desired_action,
    phone ?? existing.phone,
    hours ?? existing.hours,
    location ?? existing.location,
    value_statement ?? existing.value_statement,
    services ? JSON.stringify(services) : existing.services,
    logo_url ?? existing.logo_url,
    id
  );

  res.json({ status: "updated" });
});

app.post("/api/website/:businessId", (req, res) => {
  const { businessId } = req.params;
  const business = db
    .prepare("SELECT * FROM business WHERE id = ?")
    .get(businessId);

  if (!business) {
    return res.status(404).json({ error: "Business not found." });
  }

  const services = business.services ? JSON.parse(business.services) : [];
  const content = buildWebsiteContent({ ...business, services });

  const existing = db
    .prepare("SELECT id FROM website WHERE business_id = ?")
    .get(businessId);

  if (existing) {
    db.prepare(
      `
      UPDATE website
      SET content = ?, status = ?
      WHERE business_id = ?
    `
    ).run(JSON.stringify(content), "draft", businessId);
  } else {
    db.prepare(
      `
      INSERT INTO website (business_id, status, content, created_at)
      VALUES (?, ?, ?, ?)
    `
    ).run(businessId, "draft", JSON.stringify(content), now());
  }

  res.json({ status: "generated", content });
});

app.get("/api/website/:businessId", (req, res) => {
  const { businessId } = req.params;
  const business = db
    .prepare("SELECT * FROM business WHERE id = ?")
    .get(businessId);

  if (!business) {
    return res.status(404).json({ error: "Business not found." });
  }

  const website = db
    .prepare("SELECT * FROM website WHERE business_id = ?")
    .get(businessId);

  res.json({
    business: {
      ...business,
      services: business.services ? JSON.parse(business.services) : []
    },
    website: website
      ? { ...website, content: JSON.parse(website.content) }
      : null
  });
});

app.put("/api/website/:businessId", (req, res) => {
  const { businessId } = req.params;
  const { content } = req.body;

  if (!content) {
    return res.status(400).json({ error: "Content is required." });
  }

  db.prepare(
    `
    UPDATE website
    SET content = ?
    WHERE business_id = ?
  `
  ).run(JSON.stringify(content), businessId);

  res.json({ status: "saved" });
});

app.post("/api/leads", (req, res) => {
  const { businessId, name, contactInfo, message } = req.body;

  if (!businessId || !name || !contactInfo || !message) {
    return res.status(400).json({ error: "Missing lead fields." });
  }

  db.prepare(
    `
    INSERT INTO lead (business_id, name, contact_info, message, created_at)
    VALUES (?, ?, ?, ?, ?)
  `
  ).run(businessId, name, contactInfo, message, now());

  db.prepare(
    `
    UPDATE crm_record
    SET last_activity = ?
    WHERE business_id = ?
  `
  ).run(now(), businessId);

  res.status(201).json({ status: "received" });
});

app.post("/api/help/:businessId", (req, res) => {
  const { businessId } = req.params;
  const existing = db
    .prepare("SELECT id FROM crm_record WHERE business_id = ?")
    .get(businessId);

  if (existing) {
    db.prepare(
      `
      UPDATE crm_record
      SET priority = ?, last_activity = ?
      WHERE business_id = ?
    `
    ).run("intent", now(), businessId);
  } else {
    db.prepare(
      `
      INSERT INTO crm_record (business_id, priority, last_activity)
      VALUES (?, ?, ?)
    `
    ).run(businessId, "intent", now());
  }

  res.json({ status: "flagged" });
});

app.listen(port, () => {
  console.log(`API server running on port ${port}`);
});
