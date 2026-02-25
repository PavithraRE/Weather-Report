import React, { useState } from "react";
import axios from "axios";

function WeatherMonth() {
  const [month, setMonth] = useState("");
  const [data, setData] = useState([]);

 const fetchData = () => {
  const dummy = [
    {
      date: "2015-03-12",
      temperature: 29,
      humidity: 55,
      pressure: 1012,
      condition: "Sunny"
    }
  ];

  setData(dummy);
};
  return (
    <div className="card">
      <h2>Weather By Month</h2>

      <input
        type="number"
        placeholder="Enter Month (1-12)"
        value={month}
        onChange={(e) => setMonth(e.target.value)}
      />

      <button onClick={fetchData}>Fetch</button>

      <ul>
        {data.map((item, index) => (
          <li key={index}>
            {new Date(item.date).toDateString()} | Temp: {item.temperature}°C |
            Humidity: {item.humidity}% | Pressure: {item.pressure} |
            Condition: {item.condition}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default WeatherMonth;