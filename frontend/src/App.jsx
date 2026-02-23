import { useEffect, useState } from "react";

import Starfield from "./components/Starfield";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Dashboard from "./components/Dashboard";
import Challenge from "./components/Challenge";
import Pipeline from "./components/Pipeline";
import LakeForecast from "./components/LakeForecast";

export default function App() {
  const [page, setPage] = useState("home");

  // 🔹 Backend data state
  const [lakes, setLakes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔹 Navigation handler
  const handleNavigate = (target) => {
    if (target === "dashboard") {
      setPage("dashboard");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setPage("home");
    setTimeout(() => {
      const el = document.getElementById(target);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  // 🔹 Fetch backend data ONLY when dashboard opens
  useEffect(() => {
    if (page === "dashboard") {
      setLoading(true);
      setError(null);

      fetch("http://127.0.0.1:8000/api/lakes/forecast")
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch lake data");
          return res.json();
        })
        .then((data) => {
          setLakes(data);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    }
  }, [page]);

  return (
    <div style={{ position: "relative", zIndex: 1 }}>
      <Starfield />
      <Navbar activePage={page} onNavigate={handleNavigate} />

      {page === "dashboard" ? (
        /* ───────── DASHBOARD PAGE ───────── */
        <div style={{ paddingTop: 88 }}>
          <div
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              padding: "40px 40px 100px",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 52 }}>
              <div
                style={{
                  display: "inline-block",
                  padding: "4px 14px",
                  borderRadius: 100,
                  border: "1px solid rgba(0,212,255,0.3)",
                  fontSize: 12,
                  color: "var(--cyan)",
                  fontFamily: "Space Mono, monospace",
                  letterSpacing: 1,
                  marginBottom: 20,
                }}
              >
                Live Data
              </div>

              <h2
                style={{
                  fontSize: "clamp(28px,4vw,48px)",
                  fontWeight: 800,
                  letterSpacing: "-1.5px",
                  marginBottom: 14,
                  lineHeight: 1.1,
                }}
              >
                GLOF Risk <span style={{ color: "var(--cyan)" }}>Dashboard</span>
              </h2>

              <p
                style={{
                  fontSize: 17,
                  color: "var(--muted)",
                  maxWidth: 580,
                  margin: "0 auto",
                }}
              >
                Real-time glacial lake monitoring with 15-day early risk
                prediction.
              </p>
            </div>

            {/* 🔹 DATA STATES */}
            {loading && (
              <p style={{ textAlign: "center" }}>Loading lake forecasts…</p>
            )}

            {error && (
              <p style={{ textAlign: "center", color: "red" }}>{error}</p>
            )}

            {/* 🔹 LAKE FORECASTS */}
            {lakes.map((lake) => (
              <LakeForecast key={lake.lake_id} lake={lake} />
            ))}
          </div>
        </div>
      ) : (
        /* ───────── HOME PAGE ───────── */
        <>
          <Hero onNavigate={handleNavigate} />

          {/* Inline dashboard preview */}
          <div
            id="dashboard-preview"
            style={{
              maxWidth: 1200,
              margin: "0 auto",
              padding: "0 40px 100px",
            }}
          >
            <div style={{ textAlign: "center", marginBottom: 52 }}>
              <div
                style={{
                  display: "inline-block",
                  padding: "4px 14px",
                  borderRadius: 100,
                  border: "1px solid rgba(0,212,255,0.3)",
                  fontSize: 12,
                  color: "var(--cyan)",
                  fontFamily: "Space Mono, monospace",
                  letterSpacing: 1,
                  marginBottom: 20,
                }}
              >
                Live Data
              </div>

              <h2
                style={{
                  fontSize: "clamp(28px,4vw,48px)",
                  fontWeight: 800,
                  letterSpacing: "-1.5px",
                  marginBottom: 14,
                  lineHeight: 1.1,
                }}
              >
                Dashboard <span style={{ color: "var(--cyan)" }}>Preview</span>
              </h2>

              <p
                style={{
                  fontSize: 17,
                  color: "var(--muted)",
                  maxWidth: 580,
                  margin: "0 auto",
                }}
              >
                Early-warning insights driven by satellite imagery and climate
                intelligence.
              </p>
            </div>

            <Dashboard />
          </div>

          <Challenge />
          <Pipeline />

          <footer
            style={{
              borderTop: "1px solid var(--border)",
              padding: "40px 40px",
              textAlign: "center",
              color: "var(--muted)",
              fontSize: 13,
              fontFamily: "Space Mono, monospace",
            }}
          >
            Built with FastAPI + React · Sentinel-1 SAR · OpenWeatherMap ·{" "}
            <span style={{ color: "var(--cyan)" }}>
              GLOF Early Warning System
            </span>{" "}
            © 2026
          </footer>
        </>
      )}
    </div>
  );
}