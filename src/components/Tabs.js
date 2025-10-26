import React, { useState } from "react";
import "./Tabs.css";

const Tabs = () => {
  const [activeTab, setActiveTab] = useState("about");

  const renderContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <div className="content">
            <p>
              Hello! I'm Dave, your sales rep here from Salesforce. I've been working 
              at this awesome company for 3 years now.
            </p>
            <br />
            <p>
              I was born and raised in Albany, NY & have been living in Santa Carla 
              for the past 10 years with my wife Tiffany and my 4 year old twin 
              daughters– Emma and Ella. Both of them are just starting school, so my 
              calendar is usually blocked between 9–10 AM. This is a...
            </p>
          </div>
        );
      case "experiences":
        return (
          <div className="content">
            <p>Experiences content goes here...</p>
          </div>
        );
      case "recommended":
        return (
          <div className="content">
            <p>Recommended content goes here...</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="tabs-widget">
      <div className="tab-header">
        <button 
          className={`tab-button ${activeTab === "about" ? "active" : ""}`}
          onClick={() => setActiveTab("about")}
        >
          About Me
        </button>
        <button 
          className={`tab-button ${activeTab === "experiences" ? "active" : ""}`}
          onClick={() => setActiveTab("experiences")}
        >
          Experiences
        </button>
        <button 
          className={`tab-button ${activeTab === "recommended" ? "active" : ""}`}
          onClick={() => setActiveTab("recommended")}
        >
          Recommended
        </button>
      </div>
      <div className="tab-content">
        {renderContent()}
      </div>
    </div>
  );
};

export default Tabs;