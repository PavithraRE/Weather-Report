import React, { useState } from "react";
import axios from "axios";

function WeatherDate() {
  const [date, setDate] = useState("");
  const [data, setData] = useState(null);

 const fetchData = () => {
  setData({
    temperature: 29,
    humidity: 55,
    pressure: 1012,
    condition: "Sunny"
  });
};

  return (
    <div className="card">
      <h2>Weather By Specific Date</h2>

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button onClick={fetchData}>Fetch</button>

      {data && (
        <div className="result">
          <p>Temperature: {data.temperature}°C</p>
          <p>Humidity: {data.humidity}%</p>
          <p>Pressure: {data.pressure}</p>
          <p>Condition: {data.condition}</p>
        </div>
      )}
    </div>
  );
}

export default WeatherDate;