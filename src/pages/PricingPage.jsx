import React, { useState } from "react";
import "./PricingPage.css";
import { Link } from "react-router-dom";

const PricingPage = () => {
  const [openFaq, setOpenFaq] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? -1 : index);
  };

  /* =====================================================
     PRICING TABLE
  ===================================================== */

  const pricingRows = [
    {
      label: "Users",
      starter: "Unlimited",
      growth: "Unlimited",
      enterprise: "Unlimited",
    },
    {
      label: "OCASLead enrichment credits",
      starter: "3,000",
      growth: "8,000",
      enterprise: "Custom",
    },
    {
      label: "AI Outbound Emails",
      starter: "25,000",
      growth: "100,000",
      enterprise: "Custom",
    },
    {
      label: "OCASDialer Minutes",
      starter: "1,000",
      growth: "3,000",
      enterprise: "Custom",
    },
    {
      label: "OCASScribe Meeting Prep + Transcription",
      starter: "Unlimited",
      growth: "Unlimited",
      enterprise: "Unlimited",
    },
    {
      label: "AI LinkedIn Outreach",
      starter: "—",
      growth: "2 LI accounts",
      enterprise: "Custom",
    },
    {
      label: "AI GTM Automation",
      category: true,
    },
    {
      label: "AI Agent Inbound Engine",
      starter: "$499 / mo",
      growth: "$249 / mo",
      enterprise: "Included",
    },
    {
      label: "GTM Engineer Replacement",
      starter: "Partial",
      growth: "AI GTM Engineer",
      enterprise: "AI GTM Engineer + Forward Deploy Engineering",
    },
    {
      label: "Support & Compliance",
      category: true,
    },
    {
      label: "Support",
      starter: "Email + Chat",
      growth: "Dedicated CSE + Slack (24h SLA)",
      enterprise: "Dedicated CS + Slack (2h SLA)",
    },
    {
      label: "Security & Compliance",
      starter: "Standard",
      growth: "Standard",
      enterprise: "SOC 2 Type II, SSO, Custom DPA",
    },
  ];

  /* =====================================================
     AI INBOUND ENGINE
  ===================================================== */

  const engineItems = [
    {
      number: "01",
      title: "Web Intent Tracking",
      text:
        "Surfaces accounts researching you on your site in real time, the moment buying interest spikes.",
      position: "engine-card-1",
    },
    {
      number: "02",
      title: "Ad Inbound Monitoring",
      text:
        "Captures and attributes every lead arriving from paid campaigns, so no spend leaks.",
      position: "engine-card-2",
    },
    {
      number: "03",
      title: "AI Automated LinkedIn Outreach",
      text:
        "Auto-launches LinkedIn touches to engaged prospects to multi-thread the account.",
      position: "engine-card-3",
    },
    {
      number: "04",
      title: "Inbound Lead Qualification",
      text:
        "AI scores and filters inbound so reps spend time only on real, ready buyers.",
      position: "engine-card-4",
    },
    {
      number: "05",
      title: "AI Automated Email Outreach",
      text:
        "Triggers personalized email follow-up the moment intent fires, around the clock.",
      position: "engine-card-5",
    },
    {
      number: "06",
      title: "Inbound Lead Routing",
      text:
        "Instantly assigns each qualified lead to the right rep or sequence—zero hand-off lag.",
      position: "engine-card-6",
    },
  ];

  /* =====================================================
     ADDONS
  ===================================================== */

  const addons = [
    {
      title: "Enrichment Boost",
      description: "Hitting credit limits before month-end",
      badge: "+500 credits",
      price: "$30/mo",
    },
    {
      title: "Meetings Boost",
      description: "Running 20+ meetings per month",
      badge: "+20 recording hours",
      price: "$30/mo",
    },
    {
      title: "Calling Boost",
      description: "Running outbound call campaigns",
      badge: "+400 dialer minutes",
      price: "$40/mo",
    },
    {
      title: "Sequences Boost",
      description: "Scaling outbound campaigns",
      badge: "+500 contacts",
      price: "$60/mo",
    },
    {
      title: "Multi-Channel",
      description: "Need outreach beyond email",
      badge: "WhatsApp, SMS, LinkedIn",
      price: "$60/mo",
    },
  ];

  /* =====================================================
     FAQ
  ===================================================== */

  const faqs = [
    {
      question: "How does OCAS's pricing work?",
      answer:
        "OCAS pricing has two components that customers typically experience as one predictable monthly bill: a flat Platform Fee covering integrations, orchestration, monitoring, and ongoing operational responsibility, and an Execution Charge sized to the actual workload your team generates. You're not paying per seat, per action, or per token. You're paying for OCAS to take on real execution responsibility.",
    },
    {
      question: "What plans are available?",
      answer:
        "We offer Starter Team for early-stage teams, Growth Team for scaling sales organizations, and Enterprise for mature revenue teams. Each plan is designed around the amount of revenue operations and execution coverage your organization needs.",
    },
    {
      question: "What's included in every plan?",
      answer:
        "Every plan includes the core OCAS revenue automation foundation, user access, core workflow capabilities, and the infrastructure required to operate your revenue workflows. Specific limits and advanced services vary by plan.",
    },
    {
      question: "Why isn't OCAS priced per seat?",
      answer:
        "Because seat count doesn't reflect the work OCAS does. A team of 10 can have highly variable activity depending on how much execution work OCAS generates on your behalf—not the number of users.",
    },
    {
      question: "What happens as my team or usage grows?",
      answer:
        "Temporary spikes are absorbed without any changes. If your team's workload sustainably increases, it becomes a conversation—not a surprise bill.",
    },
    {
      question: "How does OCAS compare to the cost of ops headcount?",
      answer:
        "Most sales reps spend significant time on busywork across tools and software. OCAS absorbs the majority of that work and operates continuously, helping teams reduce operational overhead.",
    },
    {
      question: "Is there a trial or pilot option?",
      answer:
        "We offer a Proof of Value engagement for customers, where we work with your team to demonstrate measurable impact before you commit long-term.",
    },
  ];

  return (
    <main className="pricing-page">

      {/* =====================================================
          1. PRICED FOR OUTCOMES
      ===================================================== */}

      <section className="outcomes-section">

        <div className="outcomes-header">
          <div className="section-eyebrow">
            Revenue automation platform
          </div>

          <h1>Priced for outcomes</h1>

          <p>
            We don't sell seats, tokens, or feature lists.
            We sell coverage for your sales team's admin workload.
          </p>
        </div>


        <div className="pricing-table-scroll">

          <div className="pricing-table-wrapper">

            <div className="pricing-plan-spacer" />


            {/* STARTER */}

            <article className="pricing-plan starter-plan">

              <div className="plan-label">
                Starter
              </div>

              <h2>Starter Team</h2>

              <p>
                For early-stage teams
                <br />
                (Seed–Series A)
              </p>

              <div className="agreement">
                Agreement
                <strong>12 mo</strong>
              </div>

              <div className="plan-price">
                $799<span>/mo</span>
              </div>

              <button type="button">
                Book a Meeting
              </button>

            </article>


            {/* GROWTH */}

            <article className="pricing-plan growth-plan">

              <div className="best-badge">
                Best for Scaling Teams
              </div>

              <div className="plan-label">
                Growth
              </div>

              <h2>Growth Team</h2>

              <p>
                For scaling sales
                <br />
                organizations
              </p>

              <div className="agreement">
                Agreement
                <strong>12 mo</strong>
              </div>

              <div className="plan-price">
                $1,199<span>/mo</span>
              </div>

              <button type="button">
                Book a Meeting
              </button>

            </article>


            {/* ENTERPRISE */}

            <article className="pricing-plan enterprise-plan">

              <div className="plan-label">
                Enterprise
              </div>

              <h2>Enterprise</h2>

              <p>
                For mature revenue
                <br />
                teams
              </p>

              <div className="agreement">
                Agreement
                <strong>2–3 yr</strong>
              </div>

              <div className="plan-price">
                Custom
              </div>

              <button type="button">
                Speak with an Advisor
              </button>

            </article>


            {/* FEATURES */}

            {pricingRows.map((row, index) => {

              if (row.category) {
                return (
                  <React.Fragment key={`category-${index}`}>

                    <div className="feature-category">
                      {row.label}
                    </div>

                    <div className="category-empty" />
                    <div className="category-empty" />
                    <div className="category-empty" />

                  </React.Fragment>
                );
              }

              return (
                <React.Fragment key={row.label}>

                  <div className="feature-label">
                    {row.label}
                  </div>

                  <div className="feature-value starter-value">
                    {row.starter}
                  </div>

                  <div className="feature-value growth-value">
                    {row.growth}
                  </div>

                  <div className="feature-value enterprise-value">
                    {row.enterprise}
                  </div>

                </React.Fragment>
              );
            })}

          </div>

        </div>

      </section>


      {/* =====================================================
          2. AI INBOUND HERO
      ===================================================== */}

      <section className="pricing-hero">

        <div className="pricing-hero-grid" />

        <div className="pricing-hero-left">

          <div className="pricing-eyebrow">
            <span className="eyebrow-star">✣</span>
            <span>AI inbound automation</span>
          </div>

          <h2>
            AI Agent Inbound Engine —
            <br />
            <span>what's inside</span>
          </h2>

          <p>
            A complete marketing-led capture layer
            on top of the outbound stack.
          </p>

        </div>

        <div className="pricing-hero-empty" />

      </section>


      {/* =====================================================
          3. AI AGENT INBOUND ENGINE
      ===================================================== */}

      <section className="engine-section">

        <div className="engine-bg-lines" />

        <div className="engine-container">

          {engineItems.map((item) => (
            <article
              className={`engine-item ${item.position}`}
              key={item.number}
            >

              <span className="engine-number">
                {item.number}
              </span>

              <h3>
                {item.title}
              </h3>

              <p>
                {item.text}
              </p>

            </article>
          ))}


          {/* CENTER ENGINE */}

          <div className="engine-center">

            <div className="engine-circle">

              <div className="engine-dots" />

              <div className="engine-star">
                ✦
              </div>

              <h2>
                AI Agent
                <br />
                Inbound Engine
              </h2>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          4. ADDONS
      ===================================================== */}

      <section className="addons-section">

        <div className="addons-container">

          <div className="addons-header">

            <div className="section-eyebrow dark">
              Flexible expansion
            </div>

            <h2>
              Top-ups & additional add-ons
            </h2>

            <p>
              Available on all Team plans.
              Mix and match to match your workflow.
            </p>

          </div>


          <div className="addons-grid">

            {addons.map((addon, index) => (

              <article
                className="addon-card"
                key={addon.title}
                style={{
                  "--delay": `${index * 80}ms`,
                }}
              >

                <div className="addon-index">
                  0{index + 1}
                </div>

                <h3>
                  {addon.title}
                </h3>

                <p>
                  {addon.description}
                </p>

                <div className="addon-badge">
                  {addon.badge}
                </div>

                <div className="addon-price">
                  {addon.price}
                </div>

              </article>

            ))}

          </div>


          <button
            type="button"
            className="outline-button"
          >
            Book a Meeting
          </button>

        </div>

      </section>


      {/* =====================================================
          5. FAQ
      ===================================================== */}

      <section className="faq-section">

        <div className="faq-container">

          <div className="faq-intro">

            <div className="section-eyebrow dark">
              Questions
            </div>

            <h2>FAQ</h2>

            <p>
              If you have additional questions,
              please don't hesitate to contact our team.
            </p>

          </div>


          <div className="faq-list">

            {faqs.map((faq, index) => {

              const isOpen = openFaq === index;

              return (
                <div
                  className={`faq-item ${
                    isOpen ? "faq-open" : ""
                  }`}
                  key={faq.question}
                >

                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                  >

                    <span>
                      {faq.question}
                    </span>

                    <span className="faq-icon">
                      {isOpen ? "−" : "+"}
                    </span>

                  </button>


                  <div
                    className="faq-answer-wrap"
                    style={{
                      gridTemplateRows:
                        isOpen ? "1fr" : "0fr",
                    }}
                  >

                    <div className="faq-answer">

                      <p>
                        {faq.answer}
                      </p>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </section>


      {/* =====================================================
          6. FINAL CTA
      ===================================================== */}

      <section className="pricing-final">

        <div className="final-bg-lines" />

        <div className="final-glow" />

        <div className="final-content">

          <div className="final-eyebrow">
            AI Revenue infrastructure
          </div>

          <h2>
            Build the foundation
            <br />
            for AI Revenue
          </h2>

          <p>
            Connect your revenue data, workflows,
            and AI agents on a shared foundation.
          </p>
          <Link to="/demo">
          <button
            type="button"
            className="final-button"
          >
            Schedule a Consultation
          </button>
          </Link>

        </div>

      </section>

    </main>
  );
};

export default PricingPage;