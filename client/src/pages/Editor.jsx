import React, { useEffect, useState } from "react";
import {
  fetchWebsite,
  saveWebsite,
  updateBusiness,
  submitLead,
  flagNeedHelp
} from "../api.js";

const emptyService = () => ({ title: "", description: "" });

const Editor = () => {
  const [loading, setLoading] = useState(true);
  const [business, setBusiness] = useState(null);
  const [content, setContent] = useState(null);
  const [status, setStatus] = useState("");
  const [leadStatus, setLeadStatus] = useState("");
  const [leadForm, setLeadForm] = useState({
    name: "",
    contactInfo: "",
    message: ""
  });

  const [leadSubmitting, setLeadSubmitting] = useState(false);

  const businessId = localStorage.getItem("businessId");

  useEffect(() => {
  const load = async () => {
    try {
      const data = await fetchWebsite(businessId);
      setBusiness(data.business);
      setContent(data.website?.content || null);
    } catch (err) {
      const cachedRaw = localStorage.getItem("editorState");

      if (cachedRaw) {
        try {
          const cached = JSON.parse(cachedRaw);
          if (cached.business && cached.content) {
            setBusiness(cached.business);
            setContent(cached.content);
            setStatus("Recovered unsaved changes.");
            return;
          }
        } catch {
          // fall through
        }
      }

      setStatus(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (businessId) {
    load();
  } else {
    setLoading(false);
    setStatus("No business found. Please complete onboarding.");
  }
}, [businessId]);

useEffect(() => {
  if (business && content) {
    localStorage.setItem(
      "editorState",
      JSON.stringify({ business, content })
    );
  }
}, [business, content]);


  const handleBusinessChange = (field, value) => {
    setBusiness((prev) => ({ ...prev, [field]: value }));
    if (field === "value_statement") {
      setContent((prev) => ({
        ...prev,
        hero: { ...prev.hero, valueStatement: value }
      }));
    }
    if (field === "name") {
      setContent((prev) => ({
        ...prev,
        hero: { ...prev.hero, businessName: value }
      }));
    }
  };

  const handleServiceChange = (index, field, value) => {
    const nextServices = content.services.map((service, i) =>
      i === index ? { ...service, [field]: value } : service
    );
    setContent((prev) => ({ ...prev, services: nextServices }));
  };

  const addService = () => {
    if (content.services.length >= 6) {
      return;
    }
    setContent((prev) => ({
      ...prev,
      services: [...prev.services, emptyService()]
    }));
  };

  const handleSave = async () => {
    setStatus("");
    try {
      await updateBusiness(businessId, {
        name: business.name,
        contact_method: business.contact_method,
        desired_action: business.desired_action,
        phone: business.phone,
        hours: business.hours,
        location: business.location,
        value_statement: business.value_statement,
        services: content.services
      });
      await saveWebsite(businessId, content);
      setStatus("Saved.");
    } catch (err) {
      setStatus(err?.error || err?.message || "Something went wrong. " );
    }
  };

  const handleLeadSubmit = async (event) => {
  event.preventDefault();
  if (leadSubmitting) return;

  setLeadSubmitting(true);
  setLeadStatus("");

  try {
    await submitLead({ businessId, ...leadForm });
    setLeadStatus("Submitted. We'll reach out soon.");
    setLeadForm({ name: "", contactInfo: "", message: "" });
  } catch (err) {
    setLeadStatus(err?.error || err?.message || "Submission failed.");
  } finally {
    setLeadSubmitting(false);
  }
};


  const handleNeedHelp = async () => {
    setStatus("");
    try {
      await flagNeedHelp(businessId);
      setStatus("We flagged your request. We'll follow up.");
    } catch (err) {
      setStatus(err.message);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="card">Loading...</div>
      </div>
    );
  }

  if (!business || !content) {
    return (
      <div className="container">
        <div className="card">{status}</div>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Website Editor</h2>
      <div className="editor-layout">
        <div className="card">
          <h3>Business Details</h3>
          <label>
            Business name
            <input
              className="input"
              value={business.name}
              onChange={(event) =>
                handleBusinessChange("name", event.target.value)
              }
            />
          </label>
          <label>
            Value statement
            <textarea
              className="input"
              rows="3"
              value={business.value_statement || ""}
              onChange={(event) =>
                handleBusinessChange("value_statement", event.target.value)
              }
            />
          </label>
          <label>
            Phone
            <input
              className="input"
              value={business.phone || ""}
              onChange={(event) =>
                handleBusinessChange("phone", event.target.value)
              }
            />
          </label>
          <label>
            Hours
            <input
              className="input"
              value={business.hours || ""}
              onChange={(event) =>
                handleBusinessChange("hours", event.target.value)
              }
            />
          </label>
          <label>
            Location
            <input
              className="input"
              value={business.location || ""}
              onChange={(event) =>
                handleBusinessChange("location", event.target.value)
              }
            />
          </label>

          <h3>Services (3-6)</h3>
          {content.services.map((service, index) => (
            <div key={`${service.title}-${index}`} className="card">
              <label>
                Service title
                <input
                  className="input"
                  value={service.title}
                  onChange={(event) =>
                    handleServiceChange(index, "title", event.target.value)
                  }
                />
              </label>
              <label>
                Description
                <textarea
                  className="input"
                  rows="2"
                  value={service.description}
                  onChange={(event) =>
                    handleServiceChange(
                      index,
                      "description",
                      event.target.value
                    )
                  }
                />
              </label>
            </div>
          ))}
          <button className="button secondary" onClick={addService}>
            Add Service
          </button>

          <div style={{ marginTop: 16 }}>
            <button className="button" onClick={handleSave}>
              Save Updates
            </button>
            <button
              className="button secondary"
              style={{ marginLeft: 12 }}
              onClick={handleNeedHelp}
            >
              Need Help?
            </button>
          </div>
          {status && <p>{status}</p>}
        </div>

        <div className="preview">
          <section className="section hero">
            <span className="pill">Generated Website</span>
            <h1>{business.name}</h1>
            <p>{content.hero.valueStatement}</p>
            <button className="button">{content.hero.primaryCta}</button>
          </section>

          <section className="section">
            <h2>Services</h2>
            <div className="services">
              {content.services.map((service, index) => (
                <div key={`${service.title}-preview-${index}`} className="service-card">
                  <h4>{service.title || "Service title"}</h4>
                  <p>{service.description || "Service description"}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="section">
            <h2>How It Works</h2>
            <ol>
              {content.howItWorks.map((step, index) => (
                <li key={`${step}-${index}`}>{step}</li>
              ))}
            </ol>
          </section>

          <section className="section">
            <h2>Why Customers Trust Us</h2>
            <ul>
              {content.trust.map((item, index) => (
                <li key={`${item}-${index}`}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="section">
            <h2>
              {content.primaryConversion.type === "booking"
                ? "Request an Appointment"
                : "Contact Us"}
            </h2>
            <form onSubmit={handleLeadSubmit}>
              <label>
                Name
                <input
                  className="input"
                  value={leadForm.name}
                  onChange={(event) =>
                    setLeadForm((prev) => ({
                      ...prev,
                      name: event.target.value
                    }))
                  }
                />
              </label>
              <label>
                Contact Info
                <input
                  className="input"
                  value={leadForm.contactInfo}
                  onChange={(event) =>
                    setLeadForm((prev) => ({
                      ...prev,
                      contactInfo: event.target.value
                    }))
                  }
                />
              </label>
              <label>
                Message
                <textarea
                  className="input"
                  rows="3"
                  value={leadForm.message}
                  onChange={(event) =>
                    setLeadForm((prev) => ({
                      ...prev,
                      message: event.target.value
                    }))
                  }
                />
              </label>
              <button
                 className="button"
                 type="submit"
                 disabled={leadSubmitting}
              >
                 {leadSubmitting ? "Submitting..." : "Submit"}
              </button>
            </form>
            {leadStatus && <p>{leadStatus}</p>}
          </section>

          <section className="section">
            <h2>Footer</h2>
            <p>Phone: {business.phone || content.footer.phone}</p>
            <p>Hours: {business.hours || content.footer.hours}</p>
            <p>Location: {business.location || content.footer.location}</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Editor;
