import React, { useEffect } from "react";
import "./Homepage.css";
import { useTheme } from "../contexts/ThemeContext";

const Homepage = () => {
  const { isDarkMode } = useTheme();
  useEffect(() => {
    // Load the Spline viewer script
    const script = document.createElement("script");
    script.type = "module";
    script.src =
      "https://unpkg.com/@splinetool/viewer@1.10.42/build/spline-viewer.js";
    document.head.appendChild(script);

    return () => {
      // Cleanup script on component unmount
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="homepage">
      <div className="spline-background">
        <spline-viewer
          url={
            isDarkMode
              ? "https://prod.spline.design/BfDN0DG0oaVJZnRC/scene.splinecode"
              : "https://prod.spline.design/0er9GEy-bkyRDq3X/scene.splinecode"
          }
          key={isDarkMode ? "dark" : "light"} // Force re-render when theme changes
        ></spline-viewer>
      </div>

      <div className="homepage-content">
        <div className="hero-section">
          <h1 className="hero-title">Talkify</h1>
          <p className="hero-subtitle">
            Experience the future of communication with our innovative platform
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>
        </div>

        <div className="features-section">
          <div className="feature-card">
            <div className="feature-icon">�</div>
            <h3>Program Integration</h3>
            <p>Seamlessly integrated with Chandigarh University programs.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎤</div>
            <h3>Smart Voice Assistance</h3>
            <p>Offers smart voice assistance and voice chat capabilities.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌳</div>
            <h3>Tree-Structured Flow</h3>
            <p>Utilizes a tree-structured flow for easy navigation.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎓</div>
            <h3>Course Comparison</h3>
            <p>Provides course comparison and personalized recommendations.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">�️</div>
            <h3>CU Branding</h3>
            <p>Friendly for CU branding and lead generation efforts.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">�</div>
            <h3>Smart Features</h3>
            <p>Enhanced communication with intelligent automation.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
