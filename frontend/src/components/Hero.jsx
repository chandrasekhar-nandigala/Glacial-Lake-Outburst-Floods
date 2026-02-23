import React from 'react'
import styles from './Hero.module.css'

const STATS = [
  ['20+', 'Indian Glacial Lakes Analyzed'],
  ['15 Days', 'Early Risk Forecast Horizon'],
  ['Physics-Guided', 'Explainable Risk Modeling'],
  ['API-Based', 'Satellite & Climate Monitoring'],
]

export default function Hero({ onNavigate }) {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.glow} />

      <div className={styles.badge}>🛰 AI-ASSISTED EARLY WARNING SYSTEM</div>

      <h1 className={styles.title}>
        Glacial Lake<br />
        <span className={styles.accent}>Outburst Flood</span><br />
        Early Warning System
      </h1>

      <p className={styles.subtitle}>
        This system monitors Indian Himalayan glacial lakes using satellite radar imagery
        (Sentinel-1 SAR) and climate forecasts to estimate structural vulnerability and
        predict Glacial Lake Outburst Flood (GLOF) risk up to 15 days in advance — without
        relying on ground-based sensors.
      </p>

      <div className={styles.cta}>
        <button
          className={styles.btnPrimary}
          onClick={() => onNavigate('architecture')}
        >
          ◈ View Architecture →
        </button>
        <button
          className={styles.btnSecondary}
          onClick={() => onNavigate('dashboard')}
        >
          ▷ Live Demo
        </button>
        <button
          className={styles.btnSecondary}
          onClick={() => onNavigate('challenge')}
        >
          📖 Documentation
        </button>
      </div>

      <div className={styles.statsGrid}>
        {STATS.map(([value, label]) => (
          <div className={styles.statItem} key={label}>
            <div className={styles.statValue}>{value}</div>
            <div className={styles.statLabel}>{label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}