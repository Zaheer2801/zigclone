import React from "react";
import "./Industries.css";
import { ocasContent } from "@/data/ocas-content";

const Industries = () => (
  <main className="industries-page">
    <section className="industries-hero">
      <div className="industries-container">
        <h1>Proven across every major industry</h1>
        <p>OCAS adapts to your industry's unique challenges and regulations.</p>
      </div>
    </section>

    <section className="industries-grid">
      <div className="industries-container">
        {ocasContent.industries.map((industry) => (
          <div key={industry.id} className="industry-card reveal-item">
            <h3>{industry.title}</h3>
            <p>{industry.description}</p>
            <a href="#" className="learn-more">Learn more →</a>
          </div>
        ))}
      </div>
    </section>
  </main>
);

export default Industries;
