import React from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div
      className="container"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f6f7fb",
      }}
    >
      <div
        className="card"
        style={{
          maxWidth: 760,
          padding: "64px 56px",
          textAlign: "center",
          borderRadius: 16,
        }}
      >
        {/* Optional eyebrow */}
        <div
          style={{
            fontSize: 14,
            fontWeight: 600,
            letterSpacing: 0.6,
            textTransform: "uppercase",
            color: "#6b7280",
            marginBottom: 16,
          }}
        >
          Business Website Builder
        </div>

        {/* Main headline */}
        <h1
          style={{
            fontSize: 44,
            lineHeight: 1.15,
            fontWeight: 800,
            marginBottom: 20,
            color: "#0f172a",
          }}
        >
          Build a complete business website — in minutes.
        </h1>

        {/* Subheadline (Option B) */}
        <p
          style={{
            fontSize: 18,
            lineHeight: 1.6,
            color: "#475569",
            marginBottom: 36,
          }}
        >
          Answer a few guided questions and generate a professional website
          designed for how your business actually works.
        </p>

        {/* CTA */}
        <button
          className="button large"
          onClick={() => navigate("/onboarding")}
          style={{
            padding: "14px 28px",
            fontSize: 16,
            fontWeight: 600,
          }}
        >
          Build My Website
        </button>
      </div>
    </div>
  );
}
