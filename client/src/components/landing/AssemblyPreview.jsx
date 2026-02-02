import React from "react";

/**
 * Mock website preview that assembles section-by-section based on scroll phase.
 * Phase 0: Header + Hero
 * Phase 1: + Why Us
 * Phase 2: + Process
 * Phase 3: + Services
 * Phase 4: + Footer
 */
export default function AssemblyPreview({ phase }) {
  return (
    <div className="assembly-preview">
      <div className="assembly-preview__inner">
        {/* Header — always visible from phase 0 */}
        <header className={`assembly-preview__header ${phase >= 0 ? "assembly-preview--visible" : ""}`}>
          <span className="assembly-preview__brand">Your Business</span>
          <nav className="assembly-preview__nav">
            <span>Home</span>
            <span>About</span>
            <span>Services</span>
            <span>Contact</span>
          </nav>
        </header>

        {/* Hero */}
        <section className={`assembly-preview__hero ${phase >= 0 ? "assembly-preview--visible" : ""}`}>
          <h2 className="assembly-preview__hero-headline">Welcome to Your Business</h2>
          <p className="assembly-preview__hero-subtext">We help you get results. Get started today.</p>
          <div className="assembly-preview__cta">Get Started</div>
        </section>

        {/* Why Us */}
        <section className={`assembly-preview__section ${phase >= 1 ? "assembly-preview--visible" : ""}`}>
          <h3 className="assembly-preview__section-title">Why Choose Us</h3>
          <ul className="assembly-preview__bullets">
            <li>Locally owned & trusted</li>
            <li>Clear communication</li>
            <li>Quality you can count on</li>
          </ul>
        </section>

        {/* Process */}
        <section className={`assembly-preview__section ${phase >= 2 ? "assembly-preview--visible" : ""}`}>
          <h3 className="assembly-preview__section-title">How It Works</h3>
          <ol className="assembly-preview__process">
            <li>Reach out</li>
            <li>We discuss your needs</li>
            <li>You get results</li>
          </ol>
        </section>

        {/* Services */}
        <section className={`assembly-preview__section assembly-preview__services ${phase >= 3 ? "assembly-preview--visible" : ""}`}>
          <h3 className="assembly-preview__section-title">What We Offer</h3>
          <div className="assembly-preview__service-grid">
            <span>Consultation</span>
            <span>Full Service</span>
            <span>Support</span>
          </div>
        </section>

        {/* Footer */}
        <footer className={`assembly-preview__footer ${phase >= 4 ? "assembly-preview--visible" : ""}`}>
          <p className="assembly-preview__footer-brand">Your Business</p>
          <p className="assembly-preview__footer-contact">(555) 123-4567 · info@example.com</p>
        </footer>
      </div>
    </div>
  );
}
