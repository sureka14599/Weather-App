import { useEffect, useMemo, useState } from "react";
import "./WeatherApp.css";
import theme from "../data/theme.json";

export default function WeatherApp() {
  const API_KEY = "364cfadbf8a58fbcd9940ef33e2165eb"; 



  const [city, setCity] = useState("");
  const [queryCity, setQueryCity] = useState("Chennai");

  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState("idle"); 
  const [errorMsg, setErrorMsg] = useState("");

  const colors = useMemo(() => theme.colors, []);

  const fetchWeather = async (cityName) => {
    try {
      setStatus("loading");
      setErrorMsg("");
      setWeather(null);

      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
        cityName
      )}&appid=${API_KEY}&units=metric`;

      const res = await fetch(url);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.message || "City not found");
      }

      setWeather(data);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrorMsg(err.message || "Something went wrong");
    }
  };

  useEffect(() => {
    fetchWeather(queryCity);
  }, [queryCity]);

  const onSearch = (e) => {
    e.preventDefault();

    const trimmed = city.trim();
    if (!trimmed) {
      setStatus("error");
      setErrorMsg("Please enter a city name.");
      return;
    }

    setQueryCity(trimmed);
  };

  const getWeatherIcon = (main) => {
    const key = (main || "").toLowerCase();

    if (key.includes("cloud")) return "bi-clouds-fill";
    if (key.includes("rain")) return "bi-cloud-rain-heavy-fill";
    if (key.includes("drizzle")) return "bi-cloud-drizzle-fill";
    if (key.includes("thunder")) return "bi-cloud-lightning-rain-fill";
    if (key.includes("snow")) return "bi-snow2";
    if (key.includes("mist") || key.includes("fog") || key.includes("haze"))
      return "bi-cloud-fog2-fill";
    if (key.includes("clear")) return "bi-brightness-high-fill";
    return "bi-cloud-sun-fill";
  };

  const temp = weather?.main?.temp ?? null;
  const humidity = weather?.main?.humidity ?? null;
  const condition = weather?.weather?.[0]?.main ?? "";
  const description = weather?.weather?.[0]?.description ?? "";
  const country = weather?.sys?.country ?? "";
  const name = weather?.name ?? "";

  return (
    <div
      className="weather-page"
      style={{
        background: colors.bg,
      }}
    >
      <header className="weather-nav container-fluid">
        <div className="container">
          <div className="d-flex align-items-center justify-content-between py-3">
            <div className="brand d-flex align-items-center gap-2">
              <div className="brand-icon">
                <i className="bi bi-wind"></i>
              </div>
              <div className="brand-text">
                <h1 className="m-0">Weather App</h1>
                <p className="m-0">Live Weather • OpenWeatherMap</p>
              </div>
            </div>

            <div className="nav-badge d-none d-md-flex align-items-center gap-2">
              <i className="bi bi-geo-alt-fill"></i>
              <span>Search any city</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container pb-5">
        <div className="row g-4 justify-content-center">
          <div className="col-12 col-lg-5">
            <div className="card weather-card shadow-sm border-0">
              <div className="card-body p-4">
                <div className="section-title">
                  <h2>Check Weather</h2>
                  <p>Enter a city name to get live weather details.</p>
                </div>

                <form onSubmit={onSearch} className="mt-3">
                  <div className="input-group input-group-lg weather-input-group">
                    <span className="input-group-text">
                      <i className="bi bi-search"></i>
                    </span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Enter city name (Eg: Mumbai)"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                    <button className="btn btn-primary weather-btn" type="submit">
                      Search
                    </button>
                  </div>
                </form>

                <div className="quick-cities mt-4">
                  <p className="quick-title">Quick Search</p>
                  <div className="d-flex flex-wrap gap-2">
                    {["Chennai", "Delhi", "Mumbai", "Bengaluru", "London"].map(
                      (c) => (
                        <button
                          key={c}
                          className="btn btn-outline-secondary btn-sm quick-btn"
                          onClick={() => {
                            setCity(c);
                            setQueryCity(c);
                          }}
                          type="button"
                        >
                          <i className="bi bi-pin-map-fill me-1"></i>
                          {c}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {status === "error" && (
                  <div className="alert alert-danger mt-4 mb-0 d-flex align-items-start gap-2">
                    <i className="bi bi-exclamation-triangle-fill fs-5"></i>
                    <div>
                      <strong>Oops!</strong>
                      <div className="small">{errorMsg}</div>
                    </div>
                  </div>
                )}

                {status === "loading" && (
                  <div className="loader-box mt-4">
                    <div className="spinner-border" role="status" />
                    <p className="m-0">Fetching live weather...</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <div className="card weather-result shadow-sm border-0">
              <div className="card-body p-4 p-md-5">
                <div className="result-top d-flex align-items-start justify-content-between gap-3">
                  <div>
                    <p className="result-label mb-1">Current Weather</p>
                    <h3 className="result-city mb-1">
                      {name ? `${name}${country ? `, ${country}` : ""}` : "—"}
                    </h3>
                    <p className="result-desc mb-0 text-capitalize">
                      {description || "Search a city to view weather"}
                    </p>
                  </div>

                  <div className="result-icon">
                    <i className={`bi ${getWeatherIcon(condition)}`}></i>
                  </div>
                </div>

                <div className="result-divider my-4"></div>

                <div className="row g-3">
                  <div className="col-12 col-md-4">
                    <div className="stat-card">
                      <div className="stat-icon">
                        <i className="bi bi-thermometer-half"></i>
                      </div>
                      <div>
                        <p className="stat-title">Temperature</p>
                        <h4 className="stat-value">
                          {temp !== null ? `${Math.round(temp)}°C` : "—"}
                        </h4>
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-md-4">
                    <div className="stat-card">
                      <div className="stat-icon">
                        <i className="bi bi-droplet-fill"></i>
                      </div>
                      <div>
                        <p className="stat-title">Humidity</p>
                        <h4 className="stat-value">
                          {humidity !== null ? `${humidity}%` : "—"}
                        </h4>
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-md-4">
                    <div className="stat-card">
                      <div className="stat-icon">
                        <i className="bi bi-cloud-sun-fill"></i>
                      </div>
                      <div>
                        <p className="stat-title">Condition</p>
                        <h4 className="stat-value">
                          {condition ? condition : "—"}
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="note-box mt-4">
                  <i className="bi bi-info-circle-fill"></i>
                  <p className="m-0">
                    Data powered by <b>OpenWeatherMap</b>. Search any city to view
                    live updates.
                  </p>
                </div>
              </div>
            </div>

            <div className="mobile-tip mt-3 d-md-none">
              <i className="bi bi-phone-fill me-2"></i>
              Fully responsive for mobile, tablet & desktop.
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
