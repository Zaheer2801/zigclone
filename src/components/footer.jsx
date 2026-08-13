import React from "react";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">

        {/* LEFT SECTION */}
        <div className="footer-left">
          <div className="footer-logo">OCAS</div>

          <p className="copyright">
            © 2026 OCAS. All rights reserved
          </p>
        </div>

        {/* CENTER LINKS */}
        <div className="footer-links">

          <div className="footer-column">
            <a href="#how-it-works">How It Works</a>
            <a href="#enterprise">Enterprise</a>
            <a href="#pricing">Pricing</a>
          </div>

          <div className="footer-column">
            <a href="#about">About OCAS</a>
            <a href="#blog">Blog</a>
          </div>

          <div className="footer-column">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Services</a>
            <a href="#security">Security</a>
          </div>

        </div>

        {/* RIGHT SECTION */}
        <div className="footer-right">

          <div className="social-links">
            <a
              href="#linkedin"
              className="social-icon"
              aria-label="LinkedIn"
            >
              in
            </a>

            <a
              href="#youtube"
              className="social-icon youtube"
              aria-label="YouTube"
            >
              ▶
            </a>

            <a
              href="#tiktok"
              className="social-icon tiktok"
              aria-label="TikTok"
            >
              ♪
            </a>
          </div>

          <div className="designer">
            <span>Website designed by</span>

            <div className="peppermint">
              <span className="peppermint-mark">◢</span>
              <span>Peppermint</span>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Accessibility Button */}
      <button
        className="accessibility-button"
        aria-label="Accessibility options"
      >
        ◉
      </button>
    </footer>
  );
};

export default Footer;