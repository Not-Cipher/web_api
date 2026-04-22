import { useState, useEffect } from "react";

function App() {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=19.0760&longitude=72.8777&current_weather=true"
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch weather");
        }
        return res.json();
      })
      .then((data) => {
        setWeather(data.current_weather);
        setLoading(false);
      })
      .catch((err) => {
        setError("Error fetching weather data");
        setLoading(false);
      });
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Mumbai Weather</h1>

      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {weather && (
        <div style={styles.card}>
          <h2>{weather.temperature} °C</h2>
          <p>Wind Speed: {weather.windspeed} km/h</p>
          <p>Wind Direction: {weather.winddirection}°</p>
          <p>Weather Code: {weather.weathercode}</p>
          <p>Time: {weather.time}</p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial",
  },
  heading: {
    fontSize: "40px",
    marginBottom: "20px",
  },
  card: {
    backgroundColor: "#f2f2f2",
    padding: "20px",
    borderRadius: "10px",
    width: "300px",
    margin: "0 auto",
    boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
  },
};

export default App;
