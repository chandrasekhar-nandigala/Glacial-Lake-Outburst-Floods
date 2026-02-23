import React, { useState } from "react";
import styles from "./Pipeline.module.css";

const STEPS = [
  {
    num: 1,
    icon: "🛰️",
    color: "var(--blue)",
    bg: "rgba(0,136,255,0.15)",
    title: "Glacial Lake Inventory Loading",
    sub: "Initialization of Indian glacial lake database",
    detail:
      "A curated inventory of Indian glacial lakes is loaded from a CSV dataset. Each record contains lake ID, name, geographic coordinates, state/region, and surface area. This inventory acts as the base layer for all monitoring and forecasting operations.",
  },
  {
    num: 2,
    icon: "📡",
    color: "var(--cyan)",
    bg: "rgba(0,212,255,0.15)",
    title: "Satellite Image Ingestion (Sentinel-1 SAR)",
    sub: "Cloud-independent radar imagery acquisition",
    detail:
      "Sentinel-1 Ground Range Detected (GRD) SAR imagery is fetched using the Sentinel Hub Process API. For each lake, a bounding box (±0.01°) is requested. SAR is used because it works in all weather and lighting conditions. If satellite data is unavailable, the system safely falls back to area-based estimation.",
  },
  {
    num: 3,
    icon: "🧩",
    color: "#22c55e",
    bg: "rgba(34,197,94,0.15)",
    title: "Structural Vulnerability Estimation",
    sub: "Physics-guided analysis of lake stability",
    detail:
      "SAR image pixel intensities are analyzed to identify water bodies (dark backscatter). The extracted water area is converted into an approximate lake size, which is normalized into a structural vulnerability score (0–1). Larger and rapidly changing lakes receive higher vulnerability values.",
  },
  {
    num: 4,
    icon: "🌦️",
    color: "var(--warning)",
    bg: "rgba(255,140,0,0.15)",
    title: "Climate Data Integration",
    sub: "Temperature and rainfall forecasting",
    detail:
      "Meteorological forecasts are retrieved from the OpenWeather API. Temperature and rainfall data are processed into daily values. A conservative extrapolation strategy extends forecasts up to 15 days, enabling early-stage risk propagation even between satellite overpasses.",
  },
  {
    num: 5,
    icon: "⚙️",
    color: "#a855f7",
    bg: "rgba(168,85,247,0.15)",
    title: "Physics-Guided Risk Engine",
    sub: "Multi-factor daily risk computation",
    detail:
      "Risk is computed using a weighted physics-guided formula: Risk = w_struct × structural vulnerability + w_melt × melt factor + w_rain × rainfall factor. Melt contribution activates only above 0°C. Weights are region-specific for Ladakh, Sikkim, and other Himalayan regions.",
  },
  {
    num: 6,
    icon: "🚨",
    color: "var(--emergency)",
    bg: "rgba(255,59,59,0.15)",
    title: "Alert Generation & Trend Analysis",
    sub: "Explainable early warning classification",
    detail:
      "Daily risk scores are mapped to SAFE, WATCH, WARNING, or EMERGENCY levels. A trend is marked as INCREASING when risk variation across the 15-day window exceeds a threshold. Confidence is estimated based on satellite availability and weather stability, ensuring transparent and explainable warnings.",
  },
];

export default function Pipeline() {
  const [open, setOpen] = useState(null);

  return (
    <section id="architecture" className={styles.section}>
      <div className={styles.header}>
        <div className={styles.tag}>System Architecture</div>
        <h2 className={styles.title}>
          End-to-End <span className={styles.accent}>Processing Pipeline</span>
        </h2>
        <p className={styles.sub}>
          A satellite-driven, physics-guided architecture designed for early
          detection of Glacial Lake Outburst Flood risks without ground sensors.
        </p>
      </div>

      <div className={styles.steps}>
        {STEPS.map((s, i) => (
          <div className={styles.step} key={s.num}>
            <div className={styles.connector}>
              <div
                className={styles.num}
                style={{ background: s.bg, color: s.color }}
              >
                {s.num}
              </div>
              {i < STEPS.length - 1 && <div className={styles.line} />}
            </div>

            <div
              className={styles.content}
              onClick={() => setOpen(open === i ? null : i)}
            >
              <div className={styles.contentHeader}>
                <div className={styles.stepIcon}>{s.icon}</div>
                <div style={{ flex: 1, textAlign: "left" }}>
                  <div className={styles.stepTitle}>{s.title}</div>
                  <div className={styles.stepSub}>{s.sub}</div>
                </div>
                <div className={styles.chevron}>
                  {open === i ? "∧" : "∨"}
                </div>
              </div>

              {open === i && (
                <div className={styles.detail}>{s.detail}</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}