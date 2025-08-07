import React, { useEffect, useState } from "react";
import "./Homepage.css";
import { useTheme } from "../contexts/ThemeContext";

const Homepage = () => {
  const { isDarkMode } = useTheme();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    stream: "",
  });

  const streamOptions = ["Non-Medical", "Medical", "Commerce", "Arts", "Other"];

  const handleGetStarted = () => {
    setShowForm(true);
  };

  const handleStreamSelect = (stream) => {
    setFormData((prev) => ({ ...prev, stream }));
  };

  const handleNameChange = (e) => {
    setFormData((prev) => ({ ...prev, name: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.stream) {
      console.log("Form submitted:", formData);
      // Handle form submission here
    }
  };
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
            <button className="btn btn-primary" onClick={handleGetStarted}>
              Get Started
            </button>
            <button className="btn btn-secondary">Learn More</button>
          </div>
        </div>

        {!showForm ? (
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
              <p>
                Provides course comparison and personalized recommendations.
              </p>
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
        ) : (
          <div className="form-section">
            <div className="form-container">
              <h2>Let's Get Started!</h2>
              <p>Please provide your details to personalize your experience</p>

              <form onSubmit={handleSubmit} className="user-form">
                <div className="input-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleNameChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Previous Stream</label>
                  <div className="stream-buttons">
                    {streamOptions.map((stream) => (
                      <button
                        key={stream}
                        type="button"
                        className={`stream-btn ${
                          formData.stream === stream ? "active" : ""
                        }`}
                        onClick={() => handleStreamSelect(stream)}
                      >
                        {stream}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={!formData.name || !formData.stream}
                  >
                    Continue
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setShowForm(false)}
                  >
                    Back
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Homepage;
