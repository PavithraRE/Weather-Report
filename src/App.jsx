import React from "react";
import WeatherDate from "./components/WeatherDate";
import WeatherMonth from "./components/WeatherMonth";
import WeatherYear from "./components/WeatherYear";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Delhi Weather Dashboard</h1>

      <WeatherDate />
      <WeatherMonth />
      <WeatherYear />
    </div>
  );
}

export default App;