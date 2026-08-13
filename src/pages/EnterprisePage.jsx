import React, { useEffect, useRef, useState } from "react";
import "./EnterprisePage.css";
import { Link } from "react-router-dom";

const EnterprisePage = () => {
  const deploymentRef = useRef(null);
  const [deploymentVisible, setDeploymentVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDeploymentVisible(true);
        }
      },
      {
        threshold: 0.15,
      }
    );

    if (deploymentRef.current) {
      observer.observe(deploymentRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <main className="enterprise-page">

      {/* =====================================================
          DIV 1 — HERO
      ===================================================== */}
      <section className="enterprise-hero">

        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />

        <div className="enterprise-container hero-grid">

          <div className="hero-copy">

            <div className="eyebrow">
              <span className="eyebrow-target">◎</span>
              <span>AI deployment for Enterprise</span>
            </div>

            <h1>
              Build <span>the foundation</span>
              <br />
              for AI Revenue
            </h1>

            <p>
              Connect sales, marketing and account data into a structured
              business foundation that powers AI across your revenue
              organization.
            </p>
            <Link to="/demo">
            <button className="red-button">
              Schedule a Consultation
            </button>
            </Link>

          </div>

          <div className="hero-stack">

            <div className="stack-ellipse stack-top">
              Agent and OS deployment
            </div>

            <div className="stack-ellipse stack-middle">
              The AI Brain for GTM
            </div>

            <div className="stack-ellipse stack-bottom">
              Structured Data
            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          DIV 2 — CHALLENGE
      ===================================================== */}
      <section className="challenge-section">

        <div className="enterprise-container">

          <div className="challenge-eyebrow">
            <span>♧</span>
            <span>The Challenge</span>
          </div>

          <h2 className="challenge-title">
            AI Agents are ineffective when
            <br />
            <span>data is fragmented</span>
          </h2>

          <div className="challenge-statement">

            <strong>
              Without a structured foundation,
            </strong>{" "}
            AI{" "}
            <span className="fade-green">
              operates on broken
            </span>

            <br />

            <span className="fade-green">
              go-to-market data
            </span>{" "}

            <span className="fade-gray">
              — instead of true organizational
            </span>

            <br />

            <span className="fade-gray">
              knowledge.
            </span>

          </div>

        </div>
      </section>


      {/* =====================================================
          DIV 3 — AI BRAIN
          NEW LAYOUT: SOURCE → BRAIN → OUTPUT
      ===================================================== */}
      <section className="brain-section">

        <div className="brain-background-grid" />

        <div className="brain-floating-glow brain-glow-left" />
        <div className="brain-floating-glow brain-glow-right" />

        <div className="enterprise-container">

          <div className="brain-heading-row">

            <div className="brain-section-label">
              FRAGMENTED BUSINESS
              <br />
              KNOWLEDGE
            </div>

            <div className="brain-section-label right">
              AI WITH BUSINESS
              <br />
              CONTEXT
            </div>

          </div>


          <div className="brain-architecture">


            {/* LEFT COLUMN */}
            <div className="architecture-column architecture-inputs">

              <div className="architecture-column-title">
                Business Sources
              </div>

              <div className="architecture-card input-card">
                <span className="architecture-icon blue">
                  ♧
                </span>

                <div>
                  <strong>CRM</strong>
                  <small>Customer relationships</small>
                </div>

                <span className="flow-dot" />
              </div>


              <div className="architecture-card input-card">
                <span className="architecture-icon blue">
                  □
                </span>

                <div>
                  <strong>Email</strong>
                  <small>Revenue communication</small>
                </div>

                <span className="flow-dot" />
              </div>


              <div className="architecture-card input-card">
                <span className="architecture-icon blue">
                  ⌁
                </span>

                <div>
                  <strong>Marketing</strong>
                  <small>Campaign intelligence</small>
                </div>

                <span className="flow-dot" />
              </div>


              <div className="architecture-card input-card">
                <span className="architecture-icon blue">
                  ▤
                </span>

                <div>
                  <strong>ERP</strong>
                  <small>Business operations</small>
                </div>

                <span className="flow-dot" />
              </div>


              <div className="architecture-card input-card">
                <span className="architecture-icon blue">
                  ▧
                </span>

                <div>
                  <strong>Documents</strong>
                  <small>Organizational knowledge</small>
                </div>

                <span className="flow-dot" />
              </div>

            </div>


            {/* CENTER COLUMN */}
            <div className="architecture-center">

              <div className="center-connector connector-left" />
              <div className="center-connector connector-right" />

              <div className="ai-brain-main">

                <div className="brain-orbit orbit-a" />
                <div className="brain-orbit orbit-b" />

                <div className="brain-inner-particles" />

                <div className="brain-logo">
                  ↯
                </div>

                <h3>
                  The AI Brain
                  <br />
                  for Revenue
                </h3>

                <div className="brain-divider" />

                <p>
                  Connected · Structured · Governed
                </p>

                <div className="brain-live">
                  <span />
                  LIVE CONTEXT ENGINE
                </div>

              </div>

            </div>


            {/* RIGHT COLUMN */}
            <div className="architecture-column architecture-outputs">

              <div className="architecture-column-title">
                AI-Powered Context
              </div>

              <div className="architecture-card output-card">

                <span className="architecture-icon green">
                  ▣
                </span>

                <div>
                  <strong>AI-Native OS</strong>
                  <small>Revenue operating layer</small>
                </div>

                <span className="output-glow-dot" />

              </div>


              <div className="architecture-card output-card">

                <span className="architecture-icon green">
                  ▤
                </span>

                <div>
                  <strong>Custom Data</strong>
                  <small>Structured business data</small>
                </div>

                <span className="output-glow-dot" />

              </div>


              <div className="architecture-card output-card">

                <span className="architecture-icon green">
                  ✦
                </span>

                <div>
                  <strong>AI Agents</strong>
                  <small>Context-aware automation</small>
                </div>

                <span className="output-glow-dot" />

              </div>


              <div className="output-description">
                AI operates with your
                <span> business context.</span>
              </div>

            </div>

          </div>


          <div className="brain-bottom-note">
            <span />
            Connect
            <b> · </b>
            Structure
            <b> · </b>
            Govern
            <span />
          </div>

        </div>
      </section>


      {/* =====================================================
          DIV 4 — DEPLOYMENT FRAMEWORK
          NEW LAYOUT: TIMELINE
      ===================================================== */}
      <section
        ref={deploymentRef}
        className={`deployment-section ${
          deploymentVisible ? "deployment-visible" : ""
        }`}
      >

        <div className="deployment-grid" />

        <div className="deployment-orbit deployment-orbit-a" />
        <div className="deployment-orbit deployment-orbit-b" />

        <div className="deployment-light" />


        <div className="deployment-container">

          <div className="deployment-header">

            <div className="deployment-label">
              <span className="live-dot" />
              AI Enterprise Deployment
            </div>

            <h2>
              Every Enterprise engagement
              <br />
              follows a <span>structured path</span>
            </h2>

            <p>
              Every stage builds your Revenue Operating System
              before expanding AI across your organization.
            </p>

            

          </div>


          {/* TIMELINE */}
          <div className="deployment-timeline">

            <div className="timeline-line">
              <div className="timeline-progress" />
            </div>


            {/* STEP 1 */}
            <article className="timeline-step">

              <div className="timeline-number">
                01
              </div>

              <div className="timeline-card">

                <div className="timeline-card-top">
                  <span>Phase</span>
                  <span>01 / 04</span>
                </div>

                <h3>
                  Discover
                </h3>

                <p>
                  Understand your revenue organization,
                  data and workflows.
                </p>

                <div className="timeline-tags">
                  <span>Revenue</span>
                  <span>Data</span>
                  <span>Workflows</span>
                </div>

              </div>

            </article>


            {/* STEP 2 */}
            <article className="timeline-step">

              <div className="timeline-number">
                02
              </div>

              <div className="timeline-card">

                <div className="timeline-card-top">
                  <span>Phase</span>
                  <span>02 / 04</span>
                </div>

                <h3>
                  Engineer
                </h3>

                <p>
                  Connect and structure the systems
                  that power your revenue motion.
                </p>

                <div className="timeline-tags">
                  <span>Systems</span>
                  <span>Structure</span>
                  <span>Integration</span>
                </div>

              </div>

            </article>


            {/* STEP 3 */}
            <article className="timeline-step">

              <div className="timeline-number">
                03
              </div>

              <div className="timeline-card">

                <div className="timeline-card-top">
                  <span>Phase</span>
                  <span>03 / 04</span>
                </div>

                <h3>
                  Prove
                </h3>

                <p>
                  Validate AI with your data and
                  measurable revenue outcomes.
                </p>

                <div className="timeline-tags">
                  <span>Validate</span>
                  <span>AI</span>
                  <span>Outcomes</span>
                </div>

              </div>

            </article>


            {/* STEP 4 */}
            <article className="timeline-step">

              <div className="timeline-number">
                04
              </div>

              <div className="timeline-card">

                <div className="timeline-card-top">
                  <span>Phase</span>
                  <span>04 / 04</span>
                </div>

                <h3>
                  Scale
                </h3>

                <p>
                  Expand AI across your revenue
                  organization.
                </p>

                <div className="timeline-tags">
                  <span>Scale</span>
                  <span>Agents</span>
                  <span>Revenue AI</span>
                </div>

              </div>

            </article>

          </div>

        </div>
      </section>


      {/* =====================================================
          DIV 5 — FRAMEWORK CTA
      ===================================================== */}
      <section className="framework-section">

        <div className="framework-lines" />

        <div className="framework-content">

          <h2>
            Explore <span>the AI Revenue</span>
            <br />
            <span>deployment framework</span>
          </h2>

          <p>
            Learn more about OCAS's deployment methodology,
            <br />
            implementation principles, and Enterprise AI framework.
          </p>

          <button className="red-button">
            Download White Paper
          </button>

        </div>

      </section>


      {/* =====================================================
          DIV 6 — DARK FOUNDATION
      ===================================================== */}
      <section className="dark-foundation">

        <div className="dark-lines" />

        <div className="dark-content">

          <div className="dark-eyebrow">
            AI Enterprise & Revenue
          </div>

          <h2>
            <span>One revenue foundation.</span>
            <br />
            Every future AI initiative.
          </h2>

          <p>
            Build every AI Revenue workflow on the same connected foundation.
          </p>

        </div>


        <div className="foundation-roadmap">

          <div className="roadmap-line" />

          <div className="roadmap-item roadmap-one">
            <h3>
              Shared foundation
            </h3>
            <p>
              Connected customer and revenue knowledge.
            </p>
          </div>

          <div className="roadmap-item roadmap-two">
            <h3>
              AI with context
            </h3>
            <p>
              AI understanding your business and workflows.
            </p>
          </div>

          <div className="roadmap-item roadmap-three">
            <h3>
              Future AI Revenue
            </h3>
            <p>
              Every new AI workflow builds on the same foundation.
            </p>
          </div>

          <div className="roadmap-item roadmap-four">
            <h3>
              AI Revenue adoption
            </h3>
            <p>
              Scale AI across your revenue organization.
            </p>
          </div>

        </div>

      </section>


      {/* =====================================================
          DIV 7 — ENTERPRISE PARTNERSHIP
          NEW LAYOUT: RESPONSIVE CARD GRID
      ===================================================== */}
      <section className="partnership-section">

        <div className="partnership-bg-glow" />
        <div className="partnership-lines" />

        <div className="enterprise-container">

          <div className="partnership-header">

            <div className="partnership-eyebrow">
              <span />
              Built Together
            </div>

            <h2>
              An Enterprise partnership
              <br />
              <span>built around your business</span>
            </h2>

            <p className="partnership-intro">
              A deployment model designed around your revenue
              organization, your systems and your business context.
            </p>

          </div>


          <div className="partnership-grid">


            {/* CARD 1 */}
            <article className="partnership-card">

              <div className="card-top">
                <span className="card-index">
                  01
                </span>

                <span className="card-symbol">
                  ↗
                </span>
              </div>

              <h3>
                Embedded Team
              </h3>

              <p>
                Alongside your revenue team from
                discovery to deployment.
              </p>

              <div className="card-bottom-line" />

            </article>


            {/* CARD 2 */}
            <article className="partnership-card">

              <div className="card-top">
                <span className="card-index">
                  02
                </span>

                <span className="card-symbol">
                  ◎
                </span>
              </div>

              <h3>
                Proven Outcomes
              </h3>

              <p>
                Validated using your own customer
                and revenue data.
              </p>

              <div className="card-bottom-line" />

            </article>


            {/* CARD 3 */}
            <article className="partnership-card">

              <div className="card-top">
                <span className="card-index">
                  03
                </span>

                <span className="card-symbol">
                  ⌁
                </span>
              </div>

              <h3>
                Tailored Deployment
              </h3>

              <p>
                Built around your revenue workflows
                and existing systems.
              </p>

              <div className="card-bottom-line" />

            </article>


            {/* CARD 4 — HIGHLIGHT */}
            <article className="partnership-card partnership-highlight">

              <div className="highlight-background" />

              <div className="card-top">
                <span className="card-index">
                  04
                </span>

                <span className="highlight-mark">
                  ✦
                </span>
              </div>

              <h3>
                Every deployment is tailored
                to your revenue organization —
                not the other way around.
              </h3>

              <div className="highlight-bottom">
                YOUR BUSINESS
                <span />
                YOUR CONTEXT
              </div>

            </article>


            {/* CARD 5 */}
            <article className="partnership-card">

              <div className="card-top">
                <span className="card-index">
                  05
                </span>

                <span className="card-symbol">
                  ∞
                </span>
              </div>

              <h3>
                Long-Term Partnership
              </h3>

              <p>
                Built to support AI across your
                revenue organization.
              </p>

              <div className="card-bottom-line" />

            </article>

          </div>

        </div>
      </section>


      {/* =====================================================
          DIV 8 — FINAL CTA
      ===================================================== */}
      <section className="final-enterprise-cta">

        <div className="final-lines" />

        <div className="final-cta-content">

          <h2>
            Build the foundation
            <br />
            for AI Revenue
          </h2>

          <p>
            Connect your revenue data, workflows, and AI agents
            on a shared foundation.
          </p>
         <Link to="/demo">
          <button className="red-button">
            Schedule a Consultation
          </button>
          </Link>

        </div>

      </section>

    </main>
  );
};

export default EnterprisePage;