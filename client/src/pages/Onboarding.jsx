import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  updateBusiness,
  saveWebsite,
  generateWebsite,
  refineValueStatement,
} from "../api";
import LandingContextHeader from "../components/landing/LandingContextHeader";
import jjMark from "../assets/logos/jj-mark.png";
import "../styles/onboarding.css";
import "../components/landing/landing.css";

/* --------------------------------------------------
   HELPERS
-------------------------------------------------- */

function getOrCreateBusinessId() {
  let id = localStorage.getItem("businessId");
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem("businessId", id);
  }
  return id;
}

/* --------------------------------------------------
   QUESTIONS — Guided, conversational, intent-focused
   Option values used in classification/showIf are stable for logic.
-------------------------------------------------- */

const GOAL_BOOKING = "Let people book appointments with me";
const GOAL_PRODUCT = "Sell products or take orders (including food)";
const GOAL_CONTACT = "Help people find and contact me";
const GOAL_TRUST = "Look professional and build trust";
const NEEDS_APPOINTMENTS = "Yes — appointments are a big part of what I do";

const QUESTIONS = [
  {
    id: "name",
    label: "What’s your business called?",
    type: "text",
    required: true,
    helper: "This helps us personalize the rest of the conversation.",
  },
  {
    id: "businessType",
    label: "Let’s start with the basics — how would you describe your business?",
    type: "select",
    options: [
      "I offer services (consulting, repairs, sessions, etc.)",
      "I sell products",
      "Food & beverage",
      "Mix of services and products",
      "Other or not sure",
    ],
    required: true,
    helper: "This helps us understand your context before we talk about structure.",
  },
  {
    id: "hasWebsite",
    label: "Do you already have a website?",
    type: "select",
    options: [
      "Yes, but I want to improve it",
      "Yes, and it’s fine for now",
      "No — this will be my first",
      "Not sure",
    ],
    helper: "Either way is fine — we’re just mapping where you are.",
  },
  {
    id: "customerContact",
    label: "How do customers usually find or reach you?",
    type: "multi",
    options: [
      "Phone",
      "Text",
      "Walk-ins",
      "Social media",
      "Google or search",
      "Word of mouth",
      "Not sure",
    ],
    helper: "Based on what you share, we’ll highlight the ways that matter most. You can change this later.",
  },
  {
    id: "websiteGoals",
    label: "What do you want your website to help with right now?",
    type: "multi",
    options: [
      GOAL_CONTACT,
      GOAL_BOOKING,
      GOAL_PRODUCT,
      GOAL_TRUST,
      "Not sure yet",
    ],
    required: true,
    helper: "Different businesses need different things at different stages. Choose what feels closest — this doesn’t lock anything in.",
  },
  {
    id: "priority",
    label: "What matters most to you right now?",
    type: "select",
    options: [
      "Keep it simple",
      "Save time and automate where I can",
      "Grow sales or bookings",
      "Get something live quickly",
      "Not sure",
    ],
    helper: "If you’re unsure, choose what feels closest. There’s no wrong answer.",
  },
  {
    id: "needsScheduling",
    label: "Do your customers need to book specific times?",
    type: "select",
    options: [
      NEEDS_APPOINTMENTS,
      "No — they usually call or walk in",
      "Not sure",
    ],
    showIf: (form) => form.websiteGoals?.includes(GOAL_BOOKING),
    helper: "This helps us clarify what kind of booking experience would fit.",
  },
  {
    id: "schedulingComplexity",
    label: "How does your scheduling work today?",
    type: "select",
    options: [
      "Simple — one or two offerings, flexible times",
      "Moderate — several services or team members",
      "More advanced — calendars, buffers, or rules",
      "Not sure",
    ],
    showIf: (form) => form.needsScheduling === NEEDS_APPOINTMENTS,
    helper: "We’re just understanding how you operate — nothing is set in stone.",
  },
  {
    id: "orderingNeeds",
    label: "How do you want to handle orders?",
    type: "select",
    options: [
      "Ship products",
      "Local pickup only",
      "Food pickup or delivery",
      "Just showcase — no checkout yet",
      "Not sure",
    ],
    showIf: (form) => form.websiteGoals?.includes(GOAL_PRODUCT),
    helper: "You can change this later. This just helps us understand priorities.",
  },
  {
    id: "productVolume",
    label: "Roughly how many products or items do you offer?",
    type: "select",
    options: [
      "Just a few",
      "Dozens",
      "Lots, and they change often",
      "Not sure",
    ],
    showIf: (form) => !!form.orderingNeeds,
    helper: "A rough sense is enough — this helps us map the right structure.",
  },
  {
    id: "complexityConfirm",
    label: "Looking ahead, what feels important to plan for — even if it’s not immediate?",
    type: "select",
    options: [
      "Keep it as simple as possible",
      "A bit of setup is fine if it saves time later",
      "I want more power if it helps me grow",
      "Not sure — start simple",
    ],
    helper: "It’s okay if this is still evolving. We’ll match the next step to what you chose.",
  },
  {
    id: "businessLocation",
    label: "Where is your business primarily based or operating?",
    type: "select",
    options: [
      "Local — one area or region",
      "Several regions",
      "Nationwide or broader",
      "Online only",
      "Not sure / prefer not to say",
    ],
    helper: "Optional. This just helps us keep your message grounded.",
  },
  {
    id: "valueStatement",
    label: "In a sentence or two, what should visitors know about you?",
    type: "textarea",
    helper: "Optional — you can refine this in a moment using the context from your answers. You can change it later.",
  },
];

/* --------------------------------------------------
   CLASSIFICATION (UNCHANGED)
-------------------------------------------------- */

function determineWebsiteType(form) {
  if (form.websiteGoals?.includes(GOAL_PRODUCT)) {
    return "product";
  }
  if (form.websiteGoals?.includes(GOAL_BOOKING)) {
    return "booking";
  }
  return "visibility";
}

function determineComplexity(form) {
  if (
    form.complexityConfirm === "I want more power if it helps me grow"
  ) {
    return "advanced";
  }
  if (
    form.complexityConfirm === "A bit of setup is fine if it saves time later"
  ) {
    return "standard";
  }
  return "simple";
}

/* --------------------------------------------------
   FINAL STEP — SYNTHESIS COPY (why, what, reassurance)
-------------------------------------------------- */

function getWebsiteTypeLabel(type) {
  switch (type) {
    case "booking":
      return "a booking-focused foundation";
    case "product":
      return "a product or order-focused foundation";
    default:
      return "a visibility and contact-focused foundation";
  }
}

function getComplexityLabel(complexity) {
  switch (complexity) {
    case "advanced":
      return "more capability and flexibility";
    case "standard":
      return "a moderate level of structure";
    default:
      return "a simple, straightforward structure";
  }
}

/**
 * Build plain-language "why" explanation from user's answers.
 * Connects outcome to signals (goals, priority, complexity choice).
 */
function getWhyThisFoundation(form) {
  const type = determineWebsiteType(form);
  const complexity = determineComplexity(form);
  const goals = form.websiteGoals || [];
  const priority = form.priority || "";
  const complexityChoice = form.complexityConfirm || "";

  const parts = [];

  if (goals.length > 0) {
    const goalPhrases = goals
      .filter((g) => g && g !== "Not sure yet")
      .slice(0, 3)
      .map((g) => (g === GOAL_BOOKING ? "supporting booking" : g === GOAL_PRODUCT ? "selling or taking orders" : g === GOAL_CONTACT ? "being found and contacted" : g === GOAL_TRUST ? "looking professional and building trust" : null))
      .filter(Boolean);
    if (goalPhrases.length > 0) {
      parts.push(`your goals include ${goalPhrases.join(", ")}`);
    }
  }

  if (priority && priority !== "Not sure") {
    if (priority === "Keep it simple") parts.push("keeping things simple matters most to you");
    else if (priority === "Grow sales or bookings") parts.push("growing sales or bookings is a priority");
    else if (priority === "Get something live quickly") parts.push("you want to get something live without delay");
    else if (priority === "Save time and automate where I can") parts.push("you’re open to a bit of setup if it saves time later");
  }

  if (complexityChoice && complexityChoice !== "Not sure — start simple") {
    if (complexityChoice === "Keep it as simple as possible") parts.push("you prefer to keep complexity low");
    else if (complexityChoice === "A bit of setup is fine if it saves time later") parts.push("you’re comfortable with moderate structure");
    else if (complexityChoice === "I want more power if it helps me grow") parts.push("you want more capability as you grow");
  }

  const typeLabel = getWebsiteTypeLabel(type);
  const complexityLabel = getComplexityLabel(complexity);

  if (parts.length === 0) {
    return `This direction was chosen to match where you are right now. You’ll get ${typeLabel} with ${complexityLabel}. You can adjust this later.`;
  }

  const reason = parts.length === 1 ? parts[0] : parts.length === 2 ? `${parts[0]} and ${parts[1]}` : `${parts.slice(0, -1).join(", ")}, and ${parts[parts.length - 1]}`;
  return `This direction was chosen because ${reason}. Together, those signals suggest that your business benefits most from ${typeLabel} with ${complexityLabel}.`;
}

/**
 * What this foundation helps with — practical value, no promises.
 */
function getWhatThisHelpsWith(websiteType) {
  if (websiteType === "booking") {
    return "This foundation is designed to make it easier to communicate what you do, let people book or inquire without friction, and keep your offering clear so you can adjust as you grow.";
  }
  if (websiteType === "product") {
    return "This foundation is designed to make it easier to show what you offer, support orders or inquiries in a way that fits how you work, and give you a clear starting point you can expand later.";
  }
  return "This foundation is designed to make it easier to be found and contacted, present your business in a clear way, and create a base you can build on when you’re ready.";
}

/* --------------------------------------------------
   COMPONENT
-------------------------------------------------- */

export default function Onboarding() {
  const navigate = useNavigate();
  const businessId = getOrCreateBusinessId();

  const [step, setStep] = useState(0);
  const [form, setForm] = useState({});
  const [valueStatementRefined, setValueStatementRefined] = useState(false);
  const valueStatementOriginalRef = useRef(null);
  const [valueStatementLoading, setValueStatementLoading] = useState(false);
  const [valueStatementError, setValueStatementError] = useState(null);

  const current = QUESTIONS[step];
  const isRecommendationStep = step === QUESTIONS.length;

  const update = (value) => {
    setForm((prev) => ({ ...prev, [current.id]: value }));
  };

  const next = () => {
    let nextStep = step + 1;
    while (
      QUESTIONS[nextStep] &&
      QUESTIONS[nextStep].showIf &&
      !QUESTIONS[nextStep].showIf(form)
    ) {
      nextStep++;
    }
    setStep(nextStep);
  };

  const back = () => setStep((s) => Math.max(0, s - 1));

  /* -------- REFINE VALUE STATEMENT (context-aware, editor-style) -------- */
  const onRefineValueStatement = async () => {
    const raw = (form.valueStatement || "").trim();
    if (raw.length < 10) return;
    valueStatementOriginalRef.current = raw;
    setValueStatementLoading(true);
    setValueStatementError(null);
    try {
      const refined = await refineValueStatement(raw, form);
      if (refined) {
        setForm((prev) => ({ ...prev, valueStatement: refined }));
        setValueStatementRefined(true);
      }
    } catch (err) {
      setValueStatementError("We couldn’t refine it right now. You can keep or edit your words and continue.");
    } finally {
      setValueStatementLoading(false);
    }
  };

  const onRevertValueStatement = () => {
    if (valueStatementOriginalRef.current != null) {
      setForm((prev) => ({ ...prev, valueStatement: valueStatementOriginalRef.current }));
      setValueStatementRefined(false);
      valueStatementOriginalRef.current = null;
    }
  };

  const finish = async () => {
    const websiteType = determineWebsiteType(form);
    const complexity = determineComplexity(form);

    await updateBusiness(businessId, {
      name: form.name,
      website_type: websiteType,
      complexity,
      value_statement: form.valueStatement || "",
      onboarding_data: form,
    });

    await generateWebsite(businessId);

    await saveWebsite(businessId, {
      hero: {
        businessName: form.name,
        valueStatement: form.valueStatement || "",
        primaryCta:
          websiteType === "booking"
            ? "Book Appointment"
            : websiteType === "product"
            ? "View Products"
            : "Contact Us",
      },
    });

    navigate("/editor");
  };

  const progressPercent = Math.min(
    ((step + 1) / QUESTIONS.length) * 100,
    100
  );

  return (
    <div className="onboarding-page">
      <LandingContextHeader logoSrc={jjMark} />
      <div className="onboarding-chrome">
        <div className="onboarding-progress-wrap">
          <p className="onboarding-step-label">
            Step {Math.min(step + 1, QUESTIONS.length)} of {QUESTIONS.length}: Understanding your business
          </p>
          <div className="onboarding-progress">
            <div
              className="onboarding-progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
        <p className="onboarding-confidence">
          Nothing here is final • You can change anything later
        </p>
      </div>

      <div className="container onboarding-main fade">
        <div className="card onboarding-card">
        {!isRecommendationStep ? (
          <div key={step} className="onboarding-step-content">
            <p className="onboarding-section">Let’s get to know your business</p>
            <h2 className="onboarding-question">{current.label}</h2>
            {current.helper && (
              <p className="onboarding-helper">{current.helper}</p>
            )}

            {current.type === "text" && (
              <div className="onboarding-input-wrap">
                <input
                  type="text"
                  className="onboarding-input"
                  value={form[current.id] || ""}
                  onChange={(e) => update(e.target.value)}
                  placeholder="Type your answer…"
                  autoFocus
                />
              </div>
            )}

            {current.type === "textarea" && (
              <div className="onboarding-input-wrap">
                <textarea
                  className="onboarding-textarea"
                  rows={4}
                  placeholder={
                    current.id === "valueStatement"
                      ? "e.g. We’re a local bakery that focuses on fresh, simple ingredients and friendly service."
                      : undefined
                  }
                  value={form[current.id] || ""}
                  onChange={(e) => {
                    update(e.target.value);
                    if (current.id === "valueStatement") setValueStatementError(null);
                  }}
                  autoFocus
                  disabled={current.id === "valueStatement" && valueStatementLoading}
                />
                {current.id === "valueStatement" && (
                  <>
                    {valueStatementRefined && (
                      <p className="onboarding-value-refined-helper">
                        A clarified version of your message, using the context from your answers above. You can edit it or revert to your original words.
                      </p>
                    )}
                    {valueStatementError && (
                      <p className="onboarding-value-error" role="alert">
                        {valueStatementError}
                      </p>
                    )}
                    <div className="onboarding-value-actions">
                      {!valueStatementRefined ? (
                        <button
                          type="button"
                          className="onboarding-ai-assist"
                          onClick={onRefineValueStatement}
                          disabled={valueStatementLoading || (form.valueStatement || "").trim().length < 10}
                        >
                          {valueStatementLoading ? "Clarifying…" : "Clarify my message"}
                        </button>
                      ) : (
                        <button
                          type="button"
                          className="onboarding-revert-assist"
                          onClick={onRevertValueStatement}
                        >
                          Revert to my words
                        </button>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}

            {current.type === "select" && (
              <div className="onboarding-options onboarding-options--single">
                {current.options.map((option) => {
                  const isSelected = form[current.id] === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      className={`onboarding-option-card ${isSelected ? "onboarding-option-card--selected" : ""}`}
                      onClick={() => update(option)}
                    >
                      <span className="onboarding-option-card__label">
                        {option}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {current.type === "multi" && (
              <div className="onboarding-options onboarding-options--multi">
                {current.options.map((option) => {
                  const selected = form[current.id] || [];
                  const isSelected = selected.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      className={`onboarding-option-card ${isSelected ? "onboarding-option-card--selected" : ""}`}
                      onClick={() => {
                        const next = isSelected
                          ? selected.filter((x) => x !== option)
                          : [...selected, option];
                        update(next);
                      }}
                    >
                      <span className="onboarding-option-card__indicator" aria-hidden />
                      <span className="onboarding-option-card__label">
                        {option}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="onboarding-actions">
              {step > 0 ? (
                <button
                  type="button"
                  className="button secondary large"
                  onClick={back}
                >
                  Back
                </button>
              ) : (
                <span />
              )}
              <button type="button" className="button large" onClick={next}>
                {step === 0 ? "Continue" : "Next step"}
              </button>
            </div>
          </div>
        ) : (
          <div className="onboarding-step-content onboarding-recommendation">
            <p className="onboarding-section">Synthesis</p>

            {/* 1. Clear outcome statement (grounding) */}
            <h2 className="onboarding-recommendation-title">
              Based on what you shared, this is the website foundation that best fits your business right now.
            </h2>

            <div className="onboarding-recommendation-summary">
              <p className="onboarding-recommendation-summary-item">
                <strong>Foundation type</strong>
                {getWebsiteTypeLabel(determineWebsiteType(form))}
              </p>
              <p className="onboarding-recommendation-summary-item">
                <strong>Structure</strong>
                {getComplexityLabel(determineComplexity(form))}
              </p>
            </div>

            {/* 2. Why this foundation was chosen */}
            <section className="onboarding-recommendation-block">
              <h3 className="onboarding-recommendation-heading">Why this foundation was chosen</h3>
              <p className="onboarding-recommendation-body">
                {getWhyThisFoundation(form)}
              </p>
            </section>

            {/* 3. What this helps with (practical value) */}
            <section className="onboarding-recommendation-block">
              <h3 className="onboarding-recommendation-heading">What this helps with</h3>
              <p className="onboarding-recommendation-body">
                {getWhatThisHelpsWith(determineWebsiteType(form))}
              </p>
            </section>

            {/* 4. What this does not lock in (reassurance) */}
            <section className="onboarding-recommendation-block">
              <h3 className="onboarding-recommendation-heading">What this does not lock in</h3>
              <p className="onboarding-recommendation-body">
                This foundation gives you a clear starting point — not a fixed endpoint. It is not permanent, and it does not prevent you from changing direction, adding complexity, or simplifying later. You stay in control.
              </p>
            </section>

            {/* 5. How this becomes useful (transition) */}
            <section className="onboarding-recommendation-block">
              <h3 className="onboarding-recommendation-heading">What happens next</h3>
              <p className="onboarding-recommendation-body">
                You’ll be able to review this foundation, refine the wording, and adjust the structure. The next step is about understanding and alignment — not commitment. When you’re ready, you can move forward with clarity.
              </p>
            </section>

            <div className="onboarding-recommendation-actions">
              <button type="button" className="button large" onClick={finish}>
                Continue
              </button>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
