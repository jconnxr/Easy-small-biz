import React, { useEffect, useState } from "react";
import { fetchWebsite, saveWebsite } from "../api";

import BookingTemplateOne from "../templates/booking/BookingTemplateOne";
import BookingTemplateTwo from "../templates/booking/BookingTemplateTwo";
import BookingTemplateThree from "../templates/booking/BookingTemplateThree";

import ProductTemplateOne from "../templates/product/ProductTemplateOne";
import ProductTemplateTwo from "../templates/product/ProductTemplateTwo";
import ProductTemplateThree from "../templates/product/ProductTemplateThree";

import FoodTemplateOne from "../templates/food/FoodTemplateOne";
import FoodTemplateTwo from "../templates/food/FoodTemplateTwo";
import FoodTemplateThree from "../templates/food/FoodTemplateThree";

import { Link } from "react-router-dom";
import PreviewRouter from "../preview/PreviewRouter";

import TEMPLATE_DEFAULTS from "../utils/templateDefaults";

const JJ_SITE_URL = "https://jj-systems-group.vercel.app";
const JJ_CONTACT_EMAIL = "mailto:hello@jjsystemsgroup.com";
import EditorContentPanel from "./EditorContentPanel";

/* --------------------------------------------------
   CONTENT NORMALIZER
-------------------------------------------------- */

function normalizeContent(raw = {}) {
  return {
    ...TEMPLATE_DEFAULTS,
    ...raw,
    brand: { ...TEMPLATE_DEFAULTS.brand, ...(raw.brand || {}) },
    hero: { ...TEMPLATE_DEFAULTS.hero, ...(raw.hero || {}) },
    about: { ...TEMPLATE_DEFAULTS.about, ...(raw.about || {}) },
    whyUs: { ...TEMPLATE_DEFAULTS.whyUs, ...(raw.whyUs || {}) },

    services: Array.isArray(raw.services)
      ? raw.services
      : TEMPLATE_DEFAULTS.services,

    products: Array.isArray(raw.products)
      ? raw.products
      : TEMPLATE_DEFAULTS.products,

    process: Array.isArray(raw.process)
      ? raw.process
      : TEMPLATE_DEFAULTS.process,

    footer: { ...TEMPLATE_DEFAULTS.footer, ...(raw.footer || {}) },
  };
}

/* --------------------------------------------------
   TEMPLATE REGISTRY
-------------------------------------------------- */

const TEMPLATE_MAP = {
  booking: [
    { id: "b1", name: "Hero Focused", component: BookingTemplateOne },
    { id: "b2", name: "Services First", component: BookingTemplateTwo },
    { id: "b3", name: "Process Driven", component: BookingTemplateThree },
  ],
  product: [
    { id: "p1", name: "Featured Products", component: ProductTemplateOne },
    { id: "p2", name: "Catalog Focused", component: ProductTemplateTwo },
    { id: "p3", name: "Brand Story", component: ProductTemplateThree },
  ],
  food: [
    { id: "f1", name: "Order First", component: FoodTemplateOne },
    { id: "f2", name: "Menu Focused", component: FoodTemplateTwo },
    { id: "f3", name: "Local Favorite", component: FoodTemplateThree },
  ],
};

/* --------------------------------------------------
   SYSTEM EXPLANATION COPY (websiteType + complexity)
-------------------------------------------------- */

function getSystemOverview(websiteType) {
  switch (websiteType) {
    case "booking":
      return "This structure is designed for businesses that need presence, appointment flow, and clear next steps — without unnecessary complexity.";
    case "product":
      return "This structure is designed for businesses that need presence, product or order flow, and clear ways to transact — without unnecessary complexity.";
    default:
      return "This structure is designed for businesses that need presence, visibility, and clear ways to be contacted — without unnecessary complexity.";
  }
}

function getWhyThisFits(websiteType, complexity) {
  const level =
    complexity === "advanced"
      ? "more capability and flexibility"
      : complexity === "standard"
      ? "a moderate level of structure"
      : "clarity without overbuilding";
  const focus =
    websiteType === "booking"
      ? "goals around booking and customer interaction"
      : websiteType === "product"
      ? "goals around products or orders"
      : "goals around being found and building trust";
  return `Based on your responses around ${focus}, this level gives you ${level}. You can extend or simplify later.`;
}

function getWhatThisSupports(websiteType) {
  const base = [
    "Clear communication of what you do",
    "Focused customer actions (contact, inquire, or book)",
    "A foundation that can expand later",
  ];
  if (websiteType === "booking") {
    return [
      "Clear communication of what you do",
      "Focused booking or inquiry actions",
      "A foundation you can extend when ready",
    ];
  }
  if (websiteType === "product") {
    return [
      "Clear communication of what you offer",
      "Focused ordering or inquiry actions",
      "A foundation you can extend when ready",
    ];
  }
  return [
    "Clear communication of what you do",
    "Focused contact and discovery",
    "A foundation you can extend when ready",
  ];
}

const DEFERRED_ITEMS = [
  "Advanced automation",
  "High-volume workflows",
  "Complex integrations",
];

/* --------------------------------------------------
   COMPONENT
-------------------------------------------------- */

export default function Editor() {
  const businessId = localStorage.getItem("businessId");

  const [loading, setLoading] = useState(true);
  const [content, setContent] = useState(TEMPLATE_DEFAULTS);
  const [websiteType, setWebsiteType] = useState("booking");
  const [complexity, setComplexity] = useState("simple");
  const [activeTemplate, setActiveTemplate] = useState(0);

  useEffect(() => {
    const load = async () => {
      const data = await fetchWebsite(businessId);
      const hero = data.website?.content?.hero || {};

      setWebsiteType(data.business?.website_type || "booking");
      setComplexity(data.business?.complexity || "simple");

      setContent(
        normalizeContent({
          ...data.website?.content,
          brand: { name: hero.businessName || "" },
          hero: {
            headline: hero.businessName || "",
            subtext: hero.valueStatement || "",
            cta: hero.primaryCta || "View Menu",
          },
        })
      );
      setLoading(false);
    };

    load();
  }, [businessId]);

  const save = async () => {
    await saveWebsite(businessId, content);
  };

  if (loading) return <div className="container">Loading…</div>;

  const templates = TEMPLATE_MAP[websiteType] || TEMPLATE_MAP.booking;
  const ActiveTemplate =
    templates[activeTemplate]?.component || templates[0].component;

  const supportsList = getWhatThisSupports(websiteType);

  return (
    <>
      <div className="container editor-wrap">
        {/* Editor: framing + review + preview only. Ends cleanly. */}
        <header className="editor-framing">
        <h1 className="editor-framing-title">Review Your Website Foundation</h1>
        <p className="editor-framing-sub">
          This page shows a representation of the system your business needs right now, based on the clarity process you just completed.
        </p>
      </header>

      <div className="editor-layout">
        <div className="editor-panel card">
          {/* 2. System level explanation panel */}
          <section className="editor-system-panel" aria-label="System explanation">
            <h2 className="editor-system-panel-title">System overview</h2>
            <p className="editor-system-panel-body">
              {getSystemOverview(websiteType)}
            </p>
            <h3 className="editor-system-panel-heading">Why this fits</h3>
            <p className="editor-system-panel-body">
              {getWhyThisFits(websiteType, complexity)}
            </p>
            <h3 className="editor-system-panel-heading">What this supports</h3>
            <ul className="editor-system-panel-list">
              {supportsList.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
            <h3 className="editor-system-panel-heading">What’s intentionally deferred</h3>
            <ul className="editor-system-panel-list">
              {DEFERRED_ITEMS.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          <hr />

          <h3 className="editor-panel-section-title">Layout options</h3>
          <p className="editor-panel-section-note">Different ways this structure can appear.</p>
          {templates.map((t, i) => (
            <button
              key={t.id}
              className="button secondary"
              onClick={() => setActiveTemplate(i)}
            >
              {t.name}
            </button>
          ))}

          <hr />

          <EditorContentPanel content={content} setContent={setContent} />

          <hr />

          <button type="button" className="button" onClick={save}>
            Save refinements
          </button>

          <a
            className="button secondary"
            style={{ marginTop: 12, display: "inline-block" }}
            href={`http://localhost:3001/api/export/${businessId}`}
          >
            Export this structure
          </a>
        </div>

        <div className="preview-wrap">
          <p className="editor-preview-label">
            This is how the system appears when applied — a representation of the foundation, not a final delivery.
          </p>
          <div className="preview">
            <header className="site-header">
              <strong>{content.brand.name}</strong>
              <nav>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/services">Services</Link>
                <Link to="/contact">Contact</Link>
              </nav>
            </header>

            <PreviewRouter
              Template={ActiveTemplate}
              content={content}
              complexity={complexity}
            />

            <footer className="site-footer">
              © {new Date().getFullYear()} {content.brand.name}
            </footer>
          </div>
        </div>
      </div>

      {/* Handoff: outside editor, below preview. Reached by scrolling. */}
      <section className="handoff-section" aria-label="After the review">
        <div className="container handoff-inner">
          <p className="handoff-grounding">
            You’ve reviewed the foundation above. This structure can be implemented independently, reviewed and implemented with support, or extended into deeper systems later. Nothing here locks you in — it’s a starting point that can evolve as your needs do.
          </p>
          <h2 className="editor-handoff-title">Ways Teams Typically Move Forward From Here</h2>
          <p className="editor-handoff-intro">
            Different teams are at different readiness levels. Each of these is a valid next step — choose what feels right for you.
          </p>
          <p className="handoff-partner-context">
            J&J Systems Group is a systems-focused partner that works with businesses at different stages. Your timing and choice of path are respected — no pressure to decide now.
          </p>

        <div className="editor-handoff-pathways">
          <div className="editor-handoff-pathway">
            <h3 className="editor-handoff-pathway-title">Review this foundation together</h3>
            <p className="editor-handoff-pathway-body">
              Some teams prefer to walk through their foundation with a systems partner, ask questions, and confirm assumptions before implementing anything. No commitment — just discussion.
            </p>
            <a
              href={JJ_SITE_URL}
              className="editor-handoff-link"
              rel="noopener noreferrer"
            >
              Start a conversation
            </a>
          </div>

          <div className="editor-handoff-pathway">
            <h3 className="editor-handoff-pathway-title">Have this foundation implemented with support</h3>
            <p className="editor-handoff-pathway-body">
              Some businesses choose to have this structure implemented and managed so they can stay focused on operations while the system is handled for them. Partnership, not purchase.
            </p>
            <a
              href={JJ_SITE_URL}
              className="editor-handoff-link"
              rel="noopener noreferrer"
            >
              Reach out
            </a>
          </div>

          <div className="editor-handoff-pathway">
            <h3 className="editor-handoff-pathway-title">Use this as a reference and revisit later</h3>
            <p className="editor-handoff-pathway-body">
              This foundation can be saved, reviewed internally, or revisited as the business grows or priorities shift. No contact required — this is a valid and common choice.
            </p>
            <p className="editor-handoff-pathway-note">You can export this structure above and return to it anytime.</p>
          </div>

          <div className="editor-handoff-pathway">
            <h3 className="editor-handoff-pathway-title">Ask a quick question</h3>
            <p className="editor-handoff-pathway-body">
              Some users simply want to clarify one detail or confirm an assumption before deciding what to do next. A short email or conversation is enough.
            </p>
            <a
              href={JJ_CONTACT_EMAIL}
              className="editor-handoff-link"
            >
              Email a question
            </a>
          </div>
        </div>
        </div>
      </section>
    </>
  );
}
