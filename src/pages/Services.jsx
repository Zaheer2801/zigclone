import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Services.css";
import { ocasContent } from "@/data/ocas-content";

const Services = () => {
  const [activeService, setActiveService] = useState(0);
  const service = ocasContent.services[activeService];

  return (
    <main className="services-page">
      {/* Hero */}
      <section className="services-hero">
        <div className="services-hero-bg">
          <span className="hero-line line-1" />
          <span className="hero-line line-2" />
          <span className="hero-line line-3" />
        </div>
        <div className="services-container">
          <div className="services-eyebrow">
            <span>↗</span> Our Services
          </div>
          <h1>AI that handles the work reps don't want to do</h1>
          <p>Three interconnected services that form your complete revenue operating system.</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="services-grid-section">
        <div className="services-container">
          <div className="services-grid">
            {ocasContent.services.map((svc, idx) => (
              <div
                key={svc.id}
                className={`service-card ${activeService === idx ? "is-active" : ""}`}
                onClick={() => setActiveService(idx)}
              >
                <h3>{svc.title}</h3>
                <p>{svc.tagline}</p>
              </div>
            ))}
          </div>

          {/* Service Detail */}
          <div className="service-detail reveal-item">
            <div className="detail-left">
              <h2>{service.title}</h2>
              <p className="detail-description">{service.description}</p>
              <div className="detail-highlights">
                {service.highlights.map((highlight, idx) => (
                  <div key={idx} className="highlight">
                    <span className="highlight-icon">✓</span>
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="detail-right">
              <div className="features-grid">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="feature-item">
                    <div className="feature-icon">{feature.icon}</div>
                    <h4>{feature.title}</h4>
                    <p>{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <div className="services-container">
          <h2>Ready to transform your sales team?</h2>
          <p>See how OCAS works with a personalized demo.</p>
          <Link to="/demo" className="cta-button primary">
            Schedule Demo <span>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Services;
