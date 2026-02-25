import React, { useState } from "react";
import axios from "axios";

function WeatherYear() {
  const [year, setYear] = useState("");
  const [stats, setStats] = useState([]);

 const fetchStats = () => {
  const dummy = [
    { _id: 1, maxTemp: 22, minTemp: 8, medianTemp: 15.4 },
    { _id: 2, maxTemp: 25, minTemp: 10, medianTemp: 17.2 },
    { _id: 3, maxTemp: 30, minTemp: 14, medianTemp: 22.6 }
  ];

  setStats(dummy);
};

  return (
    <div className="card">
      <h2>Yearly Temperature Statistics</h2>
   <input type="number" placeholder="Enter Year (e.g., 2015)" value={year} onChange={(e) => setYear(e.target.value)}/>
  <button onClick={fetchStats}>Get Stats</button>

      {stats.length > 0 && (
        <table>
          <thead>
            <tr>
              <th>Month</th>
              <th>Max Temp</th>
              <th>Min Temp</th>
              <th>Median Temp</th>
            </tr>
          </thead>
          <tbody>
            {stats.map((item) => (
              <tr key={item._id}>
                <td>{item._id}</td>
                <td>{item.maxTemp}</td>
                <td>{item.minTemp}</td>
                <td>
                  {item.medianTemp ? item.medianTemp.toFixed(2): "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default WeatherYear;