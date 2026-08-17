import React from "react";
import { Link } from "react-router-dom";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">

        {/* LEFT SECTION */}
        <div className="footer-left">
          <div className="footer-logo">OCAS</div>

          <p className="copyright">
            © OCAS 2022 - All rights reserved
          </p>
        </div>

        {/* CENTER LINKS */}
        <div className="footer-links">

          <div className="footer-column">
            <Link to="/how-it-works">How It Works</Link>
            <Link to="/services">Services</Link>
            <Link to="/solutions">Solutions</Link>
            <Link to="/industries">Industries</Link>
            <Link to="/enterprise">Enterprise</Link>
          </div>

          <div className="footer-column">
            <Link to="/about">About OCAS</Link>
            <Link to="/blog">Blog</Link>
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
            <a href="https://waylle.com" target="_blank" rel="noopener noreferrer" className="designer-link">
              waylle.com
            </a>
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