import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Demo from "./pages/Demo";
import AboutPage from "./pages/AboutPage";
import Blog from "./pages/Blog";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import EnterprisePage from "./pages/EnterprisePage";
import Home from "./pages/Home";
import Work from "./pages/Work";
import Services from "./pages/Services";
import Solutions from "./pages/Solutions";
import Industries from "./pages/Industries";
import LogoIntro from "./components/LogoIntro";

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
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <div className="app-main">
      {!introComplete && <LogoIntro onComplete={() => setIntroComplete(true)} />}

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

          {/* SERVICES */}
          <Route
            path="/services"
            element={<Services />}
          />

          {/* SOLUTIONS */}
          <Route
            path="/solutions"
            element={<Solutions />}
          />

          {/* INDUSTRIES */}
          <Route
            path="/industries"
            element={<Industries />}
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