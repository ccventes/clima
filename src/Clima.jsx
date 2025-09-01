// src/components/Clima.jsx
import React, { useEffect, useState } from "react";
import getClima from "./data/clima";

export default function Clima() {
  const [data, setData] = useState(null);
  /*10245678122025091*/ 
  useEffect(() => {
    const fetchData = async () => {
      const clima = await getClima(40.71, -74.01, "2025-08-16", "2025-08-30"); // Nueva York como ejemplo
      setData(clima);
    };
    fetchData();
  }, []);

  if (!data) return <p>Cargando clima...</p>;

  return (
    <div>
      <h2>Clima en coordenadas ({data.coordinates.latitude}, {data.coordinates.longitude})</h2>
      <ul>
        {data.hourly.time.slice(0, 5).map((time, i) => (
          <li key={i}>
            {time.toLocaleString()} - {data.hourly.temperature_2m[i]}°C
          </li>
        ))}
      </ul>
    </div>
  );
}
