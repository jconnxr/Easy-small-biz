import React from "react";

/**
 * Edits all content sections. Single source of truth: content + setContent from Editor.
 * No new content fields — only wires up existing keys.
 */
export default function EditorContentPanel({ content, setContent }) {
  const update = (path, value) => {
    setContent((prev) => {
      const next = { ...prev };
      if (path === "brand") next.brand = { ...prev.brand, ...value };
      else if (path === "hero") next.hero = { ...prev.hero, ...value };
      else if (path === "about") next.about = { ...prev.about, ...value };
      else if (path === "whyUs") next.whyUs = { ...prev.whyUs, ...value };
      else if (path === "footer") next.footer = { ...prev.footer, ...value };
      else if (path === "services") next.services = value;
      else if (path === "process") next.process = value;
      return next;
    });
  };

  const updateArray = (key, index, value) => {
    const arr = [...(content[key] || [])];
    arr[index] = value;
    update(key, arr);
  };

  const addArrayItem = (key) => {
    const arr = [...(content[key] || []), ""];
    update(key, arr);
  };

  const removeArrayItem = (key, index) => {
    const arr = (content[key] || []).filter((_, i) => i !== index);
    update(key, arr);
  };

  const services = Array.isArray(content.services) ? content.services : [];
  const process = Array.isArray(content.process) ? content.process : [];
  const bullets = Array.isArray(content.whyUs?.bullets) ? content.whyUs.bullets : [];

  return (
    <div className="editor-content-panel">
      <h3 className="editor-content-panel-title">Refine content</h3>
      <p className="editor-content-panel-intro">
        Adjust language and content to better reflect your business. This is refinement, not redesign — you stay in control.
      </p>
      <h3>Brand</h3>
      <label className="editor-label">Business name</label>
      <input
        className="input"
        value={content.brand?.name ?? ""}
        onChange={(e) => update("brand", { name: e.target.value })}
        placeholder="Your Business Name"
      />

      <hr />

      <h3>Hero</h3>
      <label className="editor-label">Headline</label>
      <input
        className="input"
        value={content.hero?.headline ?? ""}
        onChange={(e) => update("hero", { headline: e.target.value })}
        placeholder="Welcome headline"
      />
      <label className="editor-label">Subtext</label>
      <textarea
        className="input"
        rows={3}
        value={content.hero?.subtext ?? ""}
        onChange={(e) => update("hero", { subtext: e.target.value })}
        placeholder="Supporting message"
      />
      <label className="editor-label">Primary action (button text)</label>
      <input
        className="input"
        value={content.hero?.cta ?? ""}
        onChange={(e) => update("hero", { cta: e.target.value })}
        placeholder="e.g. Contact Us, Book Now"
      />

      <hr />

      <h3>About</h3>
      <label className="editor-label">Section title</label>
      <input
        className="input"
        value={content.about?.title ?? ""}
        onChange={(e) => update("about", { title: e.target.value })}
        placeholder="About Us"
      />
      <label className="editor-label">Body</label>
      <textarea
        className="input"
        rows={4}
        value={content.about?.body ?? ""}
        onChange={(e) => update("about", { body: e.target.value })}
        placeholder="About your business"
      />

      <hr />

      <h3>Why Us</h3>
      <label className="editor-label">Section title</label>
      <input
        className="input"
        value={content.whyUs?.title ?? ""}
        onChange={(e) => update("whyUs", { title: e.target.value })}
        placeholder="Why Choose Us"
      />
      <label className="editor-label">Intro (optional)</label>
      <textarea
        className="input"
        rows={2}
        value={content.whyUs?.body ?? ""}
        onChange={(e) => update("whyUs", { body: e.target.value })}
        placeholder="Short intro before bullets"
      />
      <label className="editor-label">Bullets</label>
      {bullets.map((b, i) => (
        <div key={i} className="editor-array-row">
          <input
            className="input"
            value={b}
            onChange={(e) => {
              const next = [...bullets];
              next[i] = e.target.value;
              update("whyUs", { ...content.whyUs, bullets: next });
            }}
            placeholder={`Bullet ${i + 1}`}
          />
          <button
            type="button"
            className="button secondary editor-array-remove"
            onClick={() => {
              const next = bullets.filter((_, j) => j !== i);
              update("whyUs", { ...content.whyUs, bullets: next });
            }}
            aria-label="Remove"
          >
            −
          </button>
        </div>
      ))}
      <button type="button" className="button secondary" onClick={() => update("whyUs", { ...content.whyUs, bullets: [...bullets, ""] })}>
        + Add bullet
      </button>

      <hr />

      <h3>Services</h3>
      {services.map((s, i) => (
        <div key={i} className="editor-array-row">
          <input
            className="input"
            value={s}
            onChange={(e) => updateArray("services", i, e.target.value)}
            placeholder={`Service ${i + 1}`}
          />
          <button
            type="button"
            className="button secondary editor-array-remove"
            onClick={() => removeArrayItem("services", i)}
            aria-label="Remove"
          >
            −
          </button>
        </div>
      ))}
      <button type="button" className="button secondary" onClick={() => addArrayItem("services")}>
        + Add service
      </button>

      <hr />

      <h3>Process (How it works)</h3>
      {process.map((p, i) => (
        <div key={i} className="editor-array-row">
          <input
            className="input"
            value={p}
            onChange={(e) => updateArray("process", i, e.target.value)}
            placeholder={`Step ${i + 1}`}
          />
          <button
            type="button"
            className="button secondary editor-array-remove"
            onClick={() => removeArrayItem("process", i)}
            aria-label="Remove"
          >
            −
          </button>
        </div>
      ))}
      <button type="button" className="button secondary" onClick={() => addArrayItem("process")}>
        + Add step
      </button>

      <hr />

      <h3>Footer / Contact</h3>
      <label className="editor-label">Phone</label>
      <input
        className="input"
        value={content.footer?.phone ?? ""}
        onChange={(e) => update("footer", { phone: e.target.value })}
        placeholder="(555) 123-4567"
      />
      <label className="editor-label">Email</label>
      <input
        className="input"
        type="email"
        value={content.footer?.email ?? ""}
        onChange={(e) => update("footer", { email: e.target.value })}
        placeholder="info@example.com"
      />
      <label className="editor-label">Address</label>
      <input
        className="input"
        value={content.footer?.address ?? ""}
        onChange={(e) => update("footer", { address: e.target.value })}
        placeholder="123 Main St, City"
      />
    </div>
  );
}
