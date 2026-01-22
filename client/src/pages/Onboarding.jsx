import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createBusiness, updateBusiness, generateWebsite } from "../api.js";

const steps = [
  {
    title: "Business name",
    field: "name",
    placeholder: "Ex: Harborview Dental"
  },
  {
    title: "Business type",
    field: "type",
    placeholder: "Ex: Dental office, Salon, HVAC"
  },
  {
    title: "How do customers contact you today?",
    field: "contact_method",
    options: [
      { value: "phone", label: "Phone" },
      { value: "appointments", label: "Appointments" },
      { value: "both", label: "Both" }
    ]
  },
  {
    title: "Do you want customers to:",
    field: "desired_action",
    options: [
      { value: "call", label: "Call you" },
      { value: "request_appointment", label: "Request an appointment" }
    ]
  },
  {
    title: "Optional logo / image upload",
    field: "logo_url",
    placeholder: "Upload coming soon"
  }
];

const Onboarding = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    contact_method: "phone",
    desired_action: "call",
    logo_url: ""
  });
  const [error, setError] = useState("");

  const isLastStep = currentStep === steps.length - 1;
  const step = steps[currentStep];

  const handleNext = async () => {
    setError("");
    if (currentStep === 0 && !formData.name.trim()) {
      setError("Business name is required.");
      return;
    }
    if (currentStep === 1 && !formData.type.trim()) {
      setError("Business type is required.");
      return;
    }

    if (!isLastStep) {
      setCurrentStep((prev) => prev + 1);
      return;
    }

    setSaving(true);
    try {
      const business = await createBusiness({
        name: formData.name.trim(),
        type: formData.type.trim()
      });

      await updateBusiness(business.id, {
        contact_method: formData.contact_method,
        desired_action: formData.desired_action,
        logo_url: formData.logo_url
      });

      await generateWebsite(business.id);
      localStorage.setItem("businessId", business.id);
      navigate("/editor");

    } catch (err) {
  setError(err?.error || err?.message || "Something went wrong.");
}

 finally {  setSaving(false);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Guided Setup</h2>
        <div className="step">
          <p>
            Step {currentStep + 1} of {steps.length}
          </p>
          <h3>{step.title}</h3>
          {step.options ? (
            <div className="grid two">
              {step.options.map((option) => (
                <label key={option.value} className="card">
                  <input
                    type="radio"
                    name={step.field}
                    value={option.value}
                    checked={formData[step.field] === option.value}
                    onChange={() => handleChange(step.field, option.value)}
                  />
                  <span style={{ marginLeft: 8 }}>{option.label}</span>
                </label>
              ))}
            </div>
          ) : (
            <>
              <input
                className="input"
                type="text"
                placeholder={step.placeholder}
                value={formData[step.field]}
                onChange={(event) =>
                  handleChange(step.field, event.target.value)
                }
                disabled={step.field === "logo_url"}
              />
              {step.field === "logo_url" && (
                <p>// TODO: Add file upload support for logos.</p>
              )}
            </>
          )}
        </div>
        {error && <p style={{ color: "#dc2626" }}>{error}</p>}
        <div className="grid two">
          <button
            className="button secondary"
            onClick={handleBack}
            disabled={currentStep === 0}
          >
            Back
          </button>
          <button className="button" onClick={handleNext} disabled={saving}>
            {isLastStep ? "Generate Website" : "Next"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
