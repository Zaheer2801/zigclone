import React, { useEffect, useState } from "react";
import "./AboutPage.css";
import { Link } from "react-router-dom";

const storySlides = [
  {
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",

    text: (
      <>
        <p className="story-intro">
          When the three of them connected, it was obvious.
        </p>

        <h3>Two teams.</h3>
        <h3>Two breakthroughs.</h3>

        <h3 className="story-green">
          One missing piece each.
        </h3>

        <p className="story-bottom">
          Steve brought the domain truth. Lavish and Piyush brought the
          technical foundation.
        </p>
      </>
    ),
  },

  {
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85",

    text: (
      <>
        <p className="story-intro">
          Steve had spent 16 years in the trenches — carrying quota, leading
          teams, and building systems to fix the execution gaps that were
          costing companies revenue.
        </p>

        <h3>
          Domain truth.
        </h3>

        <h3 className="story-green">
          Real sales experience.
        </h3>
      </>
    ),
  },

  {
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85",

    text: (
      <>
        <p className="story-intro">
          Lavish and Piyush had spent over a decade building machine learning
          infrastructure with intelligence at its core.
        </p>

        <h3>
          Deep technical foundations.
        </h3>

        <h3 className="story-green">
          Intelligence built in.
        </h3>
      </>
    ),
  },
];

const AboutPage = () => {
  const [storyIndex, setStoryIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setStoryIndex((prev) => (prev + 1) % storySlides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const currentStory = storySlides[storyIndex];

  return (
    <main className="about-page">

      {/* =====================================================
          DIV 1 — THE MISSION
      ====================================================== */}

      <section className="mission-section">

        {/* ================= LEFT CONTENT ================= */}

        <div className="mission-content">

          <div className="mission-label">
            <span className="mission-icon">◎</span>
            <span>The mission</span>
          </div>

          <h1 className="mission-title">
            Giving sales back <span>to</span>
            <br />
            <span>the people it changed</span>
          </h1>

          <div className="mission-description">

            <p>
              Sales gave us opportunities our families only dreamed of —
              proof that where you started never determined where you'd go.
            </p>

            <p>
              The joy got lost. The craft got buried. People built for this
              spent their best hours on everything but what they loved.
            </p>

            <p>
              That's why we built OCAS. For them.
            </p>

          </div>

        </div>


        {/* ================= RIGHT DIAGRAM ================= */}

        <div className="mission-visual">

          <div className="diagram">

            <div className="diagram-glow"></div>

            <div className="main-circle">

              <div className="before-state"></div>

              <div className="after-state"></div>

              <div className="circle-border"></div>

              <div className="inner-circle">

                <span className="before-text">
                  Before OCAS
                </span>

                <span className="after-text">
                  After OCAS
                </span>

              </div>

            </div>


            {/* RED POINTER */}

            <div className="admin-pointer">

              <div className="admin-dot"></div>

              <div className="admin-line"></div>

              <div className="admin-label">
                Lot of Administrative work
              </div>

            </div>


            {/* GREEN POINTER */}

            <div className="sales-pointer">

              <div className="sales-label">
                100% Sales
              </div>

              <div className="sales-line"></div>

              <div className="sales-diagonal"></div>

              <div className="sales-dot"></div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          DIV 2 — OUR VISION
      ====================================================== */}

      <section className="about-vision-section">

        <div className="vision-content">

          <div className="vision-label">

            <span className="vision-eye">

              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
              >

                <path
                  d="M2.5 12s3.5-5.5 9.5-5.5S21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />

                <circle
                  cx="12"
                  cy="12"
                  r="2.6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />

              </svg>

            </span>

            <span>Our vision</span>

          </div>


          <h1 className="vision-title">

            A world where <span>people</span>

            <br />

            <span>love what they do</span>

          </h1>


          <p className="vision-description">

            Work was never supposed to feel like a burden. The best version of
            any profession looks more like a craft than a job. Something that
            gives you energy, identity, and purpose.

          </p>

        </div>

      </section>


      {/* =====================================================
          DIV 2 — OCAS VISION DIAGRAM
      ====================================================== */}

      <section className="about-diagram-section">

        <div className="diagram-wrapper">

          {/* Outer orbital arcs */}

          <div className="orbit orbit-large"></div>

          <div className="orbit orbit-medium"></div>

          <div className="orbit orbit-inner"></div>


          {/* Connecting lines */}

          <span className="diagram-line line-left"></span>

          <span className="diagram-line line-right"></span>

          <span className="diagram-line line-left-bottom"></span>

          <span className="diagram-line line-right-bottom"></span>


          {/* OCAS logo */}

          <div className="OCAS-logo">

            <div className="OCAS-dot-pattern"></div>

            <svg
              className="OCAS-symbol"
              viewBox="0 0 100 70"
              aria-hidden="true"
            >

              <path
                d="M12 19 L65 13 L48 31 L77 31 L38 57 L45 38 L19 38 Z"
                fill="white"
              />

            </svg>

          </div>


          {/* Center content */}

          <div className="diagram-center-content">

            <h2>
              OCAS starts in sales.
              <br />
              But the vision is bigger.
            </h2>


            <div className="diagram-copy">

              <p>
                Brilliant people exist in every industry. And in every
                industry, there's a weight between them and the work that
                lights them up. Slowly pulling them away from the reason they
                started.
              </p>

              <p>
                We're building the infrastructure that removes that weight
                permanently. So careers become callings. Jobs become crafts.
                And the work that once felt like a chore feels like the reason
                you get up in the morning.
              </p>

              <p>
                That's the world OCAS is building toward.
              </p>

            </div>

          </div>


          {/* LEFT TOP — PHONE */}

          <div className="diagram-icon icon-phone">

            <svg viewBox="0 0 24 24">

              <path
                d="M7.2 3.8 5.4 5.1c-.9.7-1.2 1.9-.7 2.9
                2.8 5.7 5.6 8.5 11.3 11.3 1 .5 2.2.2
                2.9-.7l1.3-1.8c.5-.7.3-1.7-.4-2.1l-3.2-1.8
                c-.6-.3-1.3-.2-1.8.3l-1.2 1.2
                c-2.3-1.3-4.2-3.2-5.5-5.5l1.2-1.2
                c.5-.5.6-1.2.3-1.8L9.3 4.2
                c-.4-.7-1.4-.9-2.1-.4Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

            </svg>

          </div>


          {/* RIGHT TOP — EMAIL */}

          <div className="diagram-icon icon-email">

            <svg viewBox="0 0 24 24">

              <rect
                x="3"
                y="5"
                width="18"
                height="14"
                rx="2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              />

              <path
                d="m4 7 8 6 8-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              />

            </svg>

          </div>


          {/* LEFT OUTER — DOCUMENT */}

          <div className="diagram-icon icon-document">

            <svg viewBox="0 0 24 24">

              <rect
                x="5"
                y="3"
                width="14"
                height="18"
                rx="2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              />

              <path
                d="M8.5 8h7M8.5 12h7M8.5 16h4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />

            </svg>

          </div>


          {/* RIGHT OUTER — PEOPLE */}

          <div className="diagram-icon icon-people">

            <svg viewBox="0 0 28 24">

              <circle
                cx="10"
                cy="8"
                r="4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              />

              <path
                d="M3 21v-2.2c0-3.1 2.9-5.3 7-5.3s7 2.2 7 5.3V21"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              />

              <path
                d="M18 5.2c2.5.2 4.5 1.8 4.5 4.1
                0 1.8-1.2 3.1-3.1 3.8
                M20 15.1c2.7.7 4.5 2.2 4.5 4.8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />

            </svg>

          </div>

        </div>

      </section>


      {/* =====================================================
          DIV 3 — OUR STORY
          VIDEO STYLE / AUTOMATIC ANIMATION
      ====================================================== */}

      <section className="about-story-section">

        {/* Background decorative lines */}

        <div className="story-bg-line story-bg-line-1"></div>
        <div className="story-bg-line story-bg-line-2"></div>
        <div className="story-bg-line story-bg-line-3"></div>


        {/* HEADER */}

        <div className="story-header">

          <div className="story-label">

            <span className="story-book-icon">

              <svg viewBox="0 0 24 24">

                <path
                  d="M4 5.5C4 4.67 4.67 4 5.5 4H10c1.1 0 2 .9 2 2v14c0-1.1-.9-2-2-2H5.5A1.5 1.5 0 0 0 4 19.5v-14Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />

                <path
                  d="M20 5.5C20 4.67 19.33 4 18.5 4H14c-1.1 0-2 .9-2 2v14c0-1.1.9-2 2-2h4.5a1.5 1.5 0 0 1 1.5 1.5v-14Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />

              </svg>

            </span>

            <span>Our story</span>

          </div>


          <h2 className="story-title">

            When <span>Sellers met Builders</span>

          </h2>

        </div>


        {/* IMAGE */}

        <div className="story-image-wrapper">

          <div
            className="story-image-card"
            key={storyIndex}
          >

            <img
              src={currentStory.image}
              alt="Our story"
            />

          </div>

        </div>


        {/* HORIZONTAL TIMELINE */}

        <div className="story-progress-line">

          <div
            className="story-progress"
            style={{
              width: `${((storyIndex + 1) / storySlides.length) * 100}%`,
            }}
          ></div>

          <div
            className="story-progress-dot"
            style={{
              left: `${((storyIndex + 0.5) / storySlides.length) * 100}%`,
            }}
          ></div>

        </div>


        {/* STORY CONTENT */}

        <div
          className="story-content"
          key={`content-${storyIndex}`}
        >

          {currentStory.text}

        </div>


        {/* SLIDE INDICATORS */}

        <div className="story-indicators">

          {storySlides.map((_, index) => (

            <button
              key={index}
              className={index === storyIndex ? "active" : ""}
              onClick={() => setStoryIndex(index)}
              aria-label={`Story ${index + 1}`}
            />

          ))}

        </div>

      </section>
      /* =====================================================
   DIV 4 — MEET THE TEAM
===================================================== */

<section className="team-section">

  <div className="team-container">

    {/* ================= TEAM HEADER ================= */}

    <div className="team-header">

      <h2 className="team-title">
        Meet the Team
      </h2>

      <p className="team-subtitle">
        A passionate group of sellers, engineers, and marketers
        united by a single mission: giving sales reps their time back.
      </p>

    </div>


    {/* ================= TEAM GRID ================= */}

    <div className="team-grid">

      {[
        {
          name: "Steve Ancheta",
          role: "Founder & CEO",
          image:
            "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=85",
        },

        {
          name: "Piyush Bhopalka",
          role: "Co-Founder & Head of Product",
          image:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85",
        },

        {
          name: "Lavish Mantri",
          role: "Co-Founder & Head of Engineering",
          image:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=85",
        },

        {
          name: "Tony White",
          role: "Founding Sales Director",
          image:
            "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=85",
        },

        {
          name: "Emily Serrano",
          role: "Founding Marketing & Brand Manager",
          image:
            "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=85",
        },

        {
          name: "Erick Ramirez",
          role: "Founding Sales Director",
          image:
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85",
        },

        {
          name: "Sharath Savvasere",
          role: "Founding Engineer",
          image:
            "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=700&q=85",
        },

        {
          name: "Andy Becerra",
          role: "Founding Customer Success Engineer",
          image:
            "https://images.unsplash.com/photo-1504257432389-52343af06ae3?auto=format&fit=crop&w=700&q=85",
        },

        {
          name: "Karthick Sankar",
          role: "Founding Engineer",
          image:
            "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=700&q=85",
        },

        {
          name: "Rohit Nayak",
          role: "Founding Product Designer",
          image:
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85",
        },

        {
          name: "Sudhanshu Singh",
          role: "AI Engineer",
          image:
            "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=700&q=85",
        },

        {
          name: "Preetham Reddy",
          role: "AI Engineer",
          image:
            "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=700&q=85",
        },

        {
          name: "Jaskaran Singh",
          role: "AI Engineer",
          image:
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85",
        },
      ].map((member, index) => (

        <article
          className="team-card"
          key={member.name}
          style={{
            "--team-delay": `${index * 0.07}s`,
          }}
        >

          <div className="team-image-wrap">

            <img
              src={member.image}
              alt={member.name}
              className="team-image"
            />

            {/* LinkedIn style badge */}

            <div className="linkedin-badge">
              in
            </div>

          </div>


          <div className="team-card-info">

            <h3>
              {member.name}
            </h3>

            <p>
              {member.role}
            </p>

          </div>

        </article>

      ))}

    </div>

  </div>


  {/* =====================================================
      DIV 5 — HIRING CTA
  ===================================================== */}

  <section className="hiring-section">

    {/* Background rays */}

    <div className="hiring-ray hiring-ray-1"></div>

    <div className="hiring-ray hiring-ray-2"></div>

    <div className="hiring-ray hiring-ray-3"></div>

    <div className="hiring-ray hiring-ray-4"></div>

    <div className="hiring-ray hiring-ray-5"></div>


    <div className="hiring-content">

      <h2>

        We’re <span>hiring!</span>

        <br />

        Join a team that lets sellers sell!

      </h2>

     <Link to="/demo">
      <button className="hiring-button">

        Explore open positions

      </button>
      </Link>

    </div>

  </section>

</section>

    </main>
  );
};

export default AboutPage;