import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import "./navbar.css";
import Logo from "../assets/logo.png";


const Navbar = () => {

  const [isVisible, setIsVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();


  /* ==========================================
     SCROLL NAVBAR
  ========================================== */

  useEffect(() => {

    let lastScrollY = window.scrollY;

    const handleScroll = () => {

      const currentScrollY = window.scrollY;


      // At top → always show
      if (currentScrollY <= 20) {

        setIsVisible(true);

        lastScrollY = currentScrollY;

        return;
      }


      // Scroll down → hide
      if (currentScrollY > lastScrollY) {

        setIsVisible(false);

        setMenuOpen(false);
      }


      // Scroll up → show
      else if (currentScrollY < lastScrollY) {

        setIsVisible(true);
      }


      lastScrollY = currentScrollY;
    };


    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );


    return () => {

      window.removeEventListener(
        "scroll",
        handleScroll
      );

    };

  }, []);


  /* ==========================================
     ROUTE CHANGE
  ========================================== */

  useEffect(() => {

    setMenuOpen(false);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  }, [location.pathname]);


  /* ==========================================
     CLOSE MENU
  ========================================== */

  const closeMenu = () => {

    setMenuOpen(false);

  };


  /* ==========================================
     LOGO
  ========================================== */

  const handleLogoClick = () => {

    setMenuOpen(false);

    if (location.pathname === "/") {

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });

    }

  };


  return (

    <header
      className={`navbar-wrapper ${
        isVisible
          ? "navbar-show"
          : "navbar-hide"
      }`}
    >

      <nav className="navbar">


        {/* =====================================
            LOGO
        ===================================== */}

        <Link
          to="/"
          className="navbar-logo"
          onClick={handleLogoClick}
        >

          <img
            src={Logo}
            alt="OCAS"
            className="navbar-logo-img"
          />

        </Link>


        {/* =====================================
            DESKTOP MENU
        ===================================== */}

        <div className="navbar-menu">


          <Link
            to="/how-it-works"
            onClick={closeMenu}
          >
            How It Works
          </Link>


          <Link
            to="/services"
            onClick={closeMenu}
          >
            Services
          </Link>


          <Link
            to="/solutions"
            onClick={closeMenu}
          >
            Solutions
          </Link>


          <Link
            to="/industries"
            onClick={closeMenu}
          >
            Industries
          </Link>


          <Link
            to="/enterprise"
            onClick={closeMenu}
          >
            Enterprise
          </Link>



          <Link
            to="/about"
            onClick={closeMenu}
          >
            About OCAS
          </Link>


          <Link
            to="/blog"
            onClick={closeMenu}
          >
            Blog
          </Link>


        </div>


        {/* =====================================
            RIGHT SIDE
        ===================================== */}

        <div className="navbar-right">


          {/* GET STARTED */}

          <Link
            to="/demo"
            className="navbar-cta"
            onClick={closeMenu}
          >
            Book a Demo
          </Link>


          {/* HAMBURGER */}

          <button
            type="button"
            className={`hamburger ${
              menuOpen ? "active" : ""
            }`}
            onClick={() =>
              setMenuOpen((prev) => !prev)
            }
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >

            <span></span>
            <span></span>
            <span></span>

          </button>


        </div>


        {/* =====================================
            MOBILE MENU
        ===================================== */}

        <div
          className={`mobile-menu ${
            menuOpen
              ? "mobile-menu-open"
              : ""
          }`}
        >


          <Link
            to="/how-it-works"
            onClick={closeMenu}
          >
            How It Works
          </Link>


          <Link
            to="/services"
            onClick={closeMenu}
          >
            Services
          </Link>


          <Link
            to="/solutions"
            onClick={closeMenu}
          >
            Solutions
          </Link>


          <Link
            to="/industries"
            onClick={closeMenu}
          >
            Industries
          </Link>


          <Link
            to="/enterprise"
            onClick={closeMenu}
          >
            Enterprise
          </Link>



          <Link
            to="/about"
            onClick={closeMenu}
          >
            About OCAS
          </Link>


          <Link
            to="/blog"
            onClick={closeMenu}
          >
            Blog
          </Link>


          <Link
            to="/demo"
            className="mobile-cta"
            onClick={closeMenu}
          >
            Book a Demo
          </Link>


        </div>


      </nav>

    </header>

  );

};


export default Navbar;