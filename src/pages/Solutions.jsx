import React from "react";
import "./Solutions.css";
import { ocasContent } from "@/data/ocas-content";

const Solutions = () => (
  <main className="solutions-page">
    <section className="solutions-hero">
      <div className="solutions-container">
        <h1>Built for every role in your revenue organization</h1>
        <p>Different teams have different needs. OCAS scales to support them all.</p>
      </div>
    </section>

    <section className="solutions-grid">
      <div className="solutions-container">
        {ocasContent.solutions.map((solution) => (
          <div key={solution.id} className="solution-card reveal-item">
            <h3>{solution.title}</h3>
            <p>{solution.description}</p>
            <div className="solution-outcomes">
              {solution.outcomes.map((outcome, idx) => (
                <div key={idx} className="outcome">✓ {outcome}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  </main>
);

export default Solutions;
