import React from "react";

const EXAMPLE_QUESTIONS = [
  { q: "What is your business name?", type: "text", example: "Acme Plumbing" },
  { q: "What do you want your website to do?", type: "multi", example: "Book appointments · Showcase services" },
  { q: "In your own words, what should customers know?", type: "textarea", example: "We fix it right the first time." },
];

export default function LandingQuestions({ onCta }) {
  return (
    <section className="landing-questions">
      <div className="landing-questions__inner">
        <h2 className="landing-questions__title">Question-based builder</h2>
        <p className="landing-questions__subtitle">
          No blank pages. We ask; you answer. Your site is generated from your answers.
        </p>
        <div className="landing-questions__list">
          {EXAMPLE_QUESTIONS.map((item, i) => (
            <div key={i} className="landing-questions__item">
              <p className="landing-questions__question">{item.q}</p>
              <p className="landing-questions__type">{item.type}</p>
              <p className="landing-questions__example">e.g. {item.example}</p>
            </div>
          ))}
        </div>
        <button type="button" className="landing-questions__cta" onClick={onCta}>
          Build My Website
        </button>
      </div>
    </section>
  );
}
