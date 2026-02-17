import { useState, useEffect } from "react";
import { getWeatherData, formatTemp, getTimeAndDate, QUICK_CITIES } from "./weatherLogic";
import "./styles/App.css";

function StatBox({ emoji, value, label }) {
  return (
    <div className="stat">
      <span className="stat-emoji">{emoji}</span>
      <span className="stat-val">{value}</span>
      <span className="stat-lbl">{label}</span>
    </div>
  );
}

function ForecastDay({ day, icon, high, low, useFahrenheit }) {
  return (
    <div className="fc-day-col">
      <span className="fc-label">{day}</span>
      <span className="fc-icon">{icon}</span>
      <span className="fc-hi">{formatTemp(high, useFahrenheit)}°</span>
      <span className="fc-lo">{formatTemp(low, useFahrenheit)}°</span>
    </div>
  );
}

function WeatherCard({ data, useFahrenheit, onToggle }) {
  const { time, date } = getTimeAndDate();

  return (
    <div className="weather-card fade-in">
      <div className="card-top">
        <div className="city-line">
          <div>
            <div className="city-name">{data.city}</div>
            <div className="province-tag">{data.province} · South Africa</div>
          </div>
          <div className="date-time">
            <div>{time}</div>
            <div>{date}</div>
          </div>
        </div>

        <div className="temp-row">
          <div className="big-icon">{data.icon}</div>
          <div className="temp-right">
            <div className="main-temp">
              {formatTemp(data.temp, useFahrenheit)}°
              <span style={{ fontSize: "22px", fontWeight: 400, letterSpacing: 0 }}>
                {useFahrenheit ? "F" : "C"}
              </span>
              <button className="unit-switch" onClick={onToggle}>
                °{useFahrenheit ? "C" : "F"}
              </button>
            </div>
            <div className="condition">{data.condition}</div>
            <div className="feels">
              feels like {formatTemp(data.feelsLike, useFahrenheit)}° &nbsp;·&nbsp;
              H: {formatTemp(data.high, useFahrenheit)}° &nbsp;
              L: {formatTemp(data.low, useFahrenheit)}°
            </div>
          </div>
        </div>
      </div>

      <div className="stats-row">
        <StatBox emoji="💧" value={`${data.humidity}%`} label="Humidity" />
        <StatBox emoji="💨" value={`${data.wind} km/h`} label="Wind" />
        <StatBox emoji="👁️" value={`${data.visibility}km`} label="Visibility" />
        <StatBox emoji="🌡️" value={`UV ${data.uv}`} label="UV Index" />
      </div>
    </div>
  );
}

function Forecast({ days, useFahrenheit }) {
  return (
    <div className="forecast-wrap fade-in">
      <div className="forecast-title">5-day forecast</div>
      <div className="forecast-days">
        {days.map((d) => (
          <ForecastDay
            key={d.day}
            day={d.day}
            icon={d.icon}
            high={d.high}
            low={d.low}
            useFahrenheit={useFahrenheit}
          />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [searchInput, setSearchInput] = useState("");
  const [weather, setWeather] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [useFahrenheit, setUseFahrenheit] = useState(false);

  // load Joburg by default since that's where most people are lol
  useEffect(() => {
    loadCity("Johannesburg");
  }, []);

  async function loadCity(city) {
    setIsLoading(true);
    setErrorMsg("");
    setWeather(null);

    try {
      const data = await getWeatherData(city);
      setWeather(data);
    } catch (err) {
      setErrorMsg(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSearch() {
    if (!searchInput.trim()) return;
    loadCity(searchInput.trim());
  }

  function handleKeyPress(e) {
    if (e.key === "Enter") handleSearch();
  }

  function handleQuickCity(city) {
    setSearchInput(city);
    loadCity(city);
  }

  return (
    <div className="wrapper">
      <div className="app-header">
        <h1>SA Weather 🇿🇦</h1>
        <p>Current conditions across South Africa</p>
      </div>

      <div className="search-area">
        <input
          type="text"
          placeholder="Search a city..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button onClick={handleSearch} disabled={isLoading}>
          {isLoading ? "..." : "Search"}
        </button>
      </div>

      {errorMsg && <div className="error-msg">⚠️ {errorMsg}</div>}

      <div className="quick-btns">
        {QUICK_CITIES.map((c) => (
          <button key={c} onClick={() => handleQuickCity(c)}>
            {c}
          </button>
        ))}
      </div>

      {isLoading && (
        <div className="loading-box">
          <div className="spinner">🌀</div>
          <div>Loading weather data...</div>
        </div>
      )}

      {!isLoading && weather && (
        <>
          <WeatherCard
            data={weather}
            useFahrenheit={useFahrenheit}
            onToggle={() => setUseFahrenheit(!useFahrenheit)}
          />
          <div style={{ height: 12 }} />
          <Forecast days={weather.forecast} useFahrenheit={useFahrenheit} />
        </>
      )}

      {!isLoading && !weather && !errorMsg && (
        <div className="empty-box">
          <div className="big">🌤️</div>
          <h3>Search for a city</h3>
          <p>Type any South African city above</p>
        </div>
      )}

      {/* TODO: maybe add a map later? */}
      <div style={{ marginTop: 40, textAlign: "center", fontSize: 11, color: "#c4a080" }}>
        Data updates every 10 min · SAST (UTC+2)
      </div>
    </div>
  );
}
