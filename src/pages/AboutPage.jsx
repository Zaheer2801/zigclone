import React from "react";
import "./AboutPage.css";
import { Link } from "react-router-dom";

const AboutPage = () => {
  return (
    <main className="about-page">
      {/* =====================================================
          MISSION SECTION
      ====================================================== */}
      <section className="mission-section">
        <div className="mission-content">
          <div className="mission-label">
            <span className="mission-icon">◎</span>
            <span>Our Mission</span>
          </div>

          <h1 className="mission-title">
            Building intelligent solutions
            <br />
            <span>for enterprise growth</span>
          </h1>

          <div className="mission-description">
            <p>
              OCAS is a software consulting and product development firm founded in 2022,
              dedicated to delivering cutting-edge solutions for businesses across industries.
            </p>

            <p>
              We combine deep technical expertise with strategic business insight to drive
              digital transformation, enabling companies to innovate faster, scale smarter,
              and stay competitive in an evolving market.
            </p>

            <p>
              Our approach: Partner closely with your team, understand your challenges,
              and deliver solutions that create lasting impact.
            </p>
          </div>
        </div>

        <div className="mission-visual">
          <div className="diagram">
            <div className="diagram-glow"></div>
            <div className="main-circle">
              <div className="before-state"></div>
              <div className="after-state"></div>
              <div className="circle-border"></div>
              <div className="inner-circle">
                <span className="before-text">Challenge</span>
                <span className="after-text">Solution</span>
              </div>
            </div>

            <div className="admin-pointer">
              <div className="admin-dot"></div>
              <div className="admin-line"></div>
              <div className="admin-label">Technical Complexity</div>
            </div>

            <div className="sales-pointer">
              <div className="sales-label">Delivered Impact</div>
              <div className="sales-line"></div>
              <div className="sales-diagonal"></div>
              <div className="sales-dot"></div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          VISION SECTION
      ====================================================== */}
      <section className="about-vision-section">
        <div className="vision-content">
          <div className="vision-label">
            <span className="vision-eye">
              <svg viewBox="0 0 24 24" aria-hidden="true">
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
            <span>Our Vision</span>
          </div>

          <h1 className="vision-title">
            Empowering businesses
            <br />
            <span>to achieve their potential</span>
          </h1>

          <p className="vision-description">
            We envision a world where companies of all sizes have access to world-class
            software engineering, strategic consulting, and innovative solutions that drive
            sustainable growth and competitive advantage.
          </p>
        </div>
      </section>

      {/* =====================================================
          COMPANY INFO SECTION
      ====================================================== */}
      <section className="company-info-section">
        <div className="info-container">
          <h2 className="info-section-title">Company Overview</h2>

          <div className="info-grid">
            <div className="info-card">
              <h3>Established</h3>
              <p className="info-value">2022</p>
              <p className="info-desc">Founded with a vision to deliver exceptional software solutions</p>
            </div>

            <div className="info-card">
              <h3>Expertise</h3>
              <p className="info-value">Multi-Industry</p>
              <p className="info-desc">Banking, Healthcare, Manufacturing, Retail, Telecom, Government</p>
            </div>

            <div className="info-card">
              <h3>Services</h3>
              <p className="info-value">3 Core Areas</p>
              <p className="info-desc">Custom Software, Digital Transformation, Product Engineering</p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          LOCATIONS SECTION
      ====================================================== */}
      <section className="locations-section">
        <div className="locations-container">
          <h2 className="locations-title">Our Locations</h2>

          <div className="locations-grid">
            <div className="location-card">
              <h3>Hyderabad, India</h3>
              <p className="location-address">
                Mcr complex, 302<br />
                Road No. 57, SBH Officers Colony<br />
                Mega Hills, Madhapur<br />
                Hyderabad, Telangana 500081
              </p>
              <div className="location-badge">Headquarters & Development</div>
            </div>

            <div className="location-card">
              <h3>Eustis, Florida, USA</h3>
              <p className="location-address">
                4105 East Orange Ave<br />
                Eustis, FL 32726<br />
                United States
              </p>
              <div className="location-badge">North American Office</div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          TEAM SECTION
      ====================================================== */}
      <section className="team-section">
        <div className="team-container">
          <div className="team-header">
            <h2 className="team-title">Meet the Team</h2>
            <p className="team-subtitle">
              Visionary leaders building the future of software consulting and product engineering.
            </p>
          </div>

          <div className="team-grid">
            {[
              {
                name: "Zaheer Shaik",
                role: "Founder & CEO",
                bio: "Visionary leader with expertise in software architecture and business strategy",
                image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=85",
              },
              {
                name: "Narendra Challa",
                role: "Co-Founder & CTO",
                bio: "Technical innovator focused on scalable systems and AI integration",
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85",
              },
            ].map((member, index) => (
              <article
                className="team-card"
                key={member.name}
                style={{
                  "--team-delay": `${index * 0.1}s`,
                }}
              >
                <div className="team-image-wrap">
                  <img src={member.image} alt={member.name} className="team-image" />
                  <div className="linkedin-badge">in</div>
                </div>

                <div className="team-card-info">
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CTA SECTION
      ====================================================== */}
      <section className="hiring-section">
        <div className="hiring-ray hiring-ray-1"></div>
        <div className="hiring-ray hiring-ray-2"></div>
        <div className="hiring-ray hiring-ray-3"></div>
        <div className="hiring-ray hiring-ray-4"></div>
        <div className="hiring-ray hiring-ray-5"></div>

        <div className="hiring-content">
          <h2>
            Ready to <span>transform your business?</span>
            <br />
            Let's build something great together.
          </h2>

          <Link to="/demo">
            <button className="hiring-button">Schedule a Demo</button>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
