import React from "react";
import { Routes, Route } from "react-router-dom";
import Demo from "./pages/Demo";
import AboutPage from "./pages/AboutPage";
import PricingPage from "./pages/PricingPage";
import Blog from "./pages/Blog";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import EnterprisePage from "./pages/EnterprisePage";
import Home from "./pages/Home";
import Work from "./pages/Work";

import "./App.css";


const DummyPage = ({ title }) => {
  return (
    <div
      style={{
        minHeight: "70vh",
        padding: "160px 40px 100px",
        textAlign: "center",
      }}
    >
      <h1>{title}</h1>
    </div>
  );
};


const App = () => {
  return (
    <div className="app-main">

      <Navbar />

      <main className="content">

        <Routes>

          {/* HOME */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* HOW IT WORKS */}
          <Route
            path="/how-it-works"
            element={<Work />}
          />

          {/* ENTERPRISE */}
          <Route
            path="/enterprise"
            element={
              <EnterprisePage/>
            }
          />

          {/* PRICING */}
          <Route
            path="/pricing"
            element={
              <PricingPage/>
            }
          />

          {/* ABOUT */}
          <Route
            path="/about"
            element={
              <AboutPage/>
            }
          />

          {/* BLOG */}
          <Route
            path="/blog"
            element={
              <Blog/>
            }
          />

          {/* LOGIN */}
          <Route
            path="/login"
            element={
              <DummyPage title="Login" />
            }
          />

          {/* GET STARTED / DEMO */}
          <Route
            path="/demo"
            element={
              <Demo/>
            }
          />

          {/* UNKNOWN URL */}
          <Route
            path="*"
            element={<Home />}
          />

        </Routes>

      </main>

      <Footer />

    </div>
  );
};

export default App;