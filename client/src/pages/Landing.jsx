import React from "react";
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="container">
      <div className="card">
        <span className="pill">Contact / Booking Websites</span>
        <h1>Build a complete small business website in minutes.</h1>
        <p>
          Answer a few guided questions and instantly generate a single-page
          website that captures leads and booking requests.
        </p>
        <Link className="button" to="/onboarding">
          Start Guided Setup
        </Link>
      </div>
    </div>
  );
};

export default Landing;
