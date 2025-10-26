import React from "react";
import "./App.css";
import Tabs from "./components/Tabs";
import Gallery from "./components/Gallery";

function App() {
  return (
    <div className="app-container">
      <div className="left-panel">
      </div>
      <div className="right-panel">
        <Tabs />
        <Gallery />
      </div>
    </div>
  );
}

export default App;