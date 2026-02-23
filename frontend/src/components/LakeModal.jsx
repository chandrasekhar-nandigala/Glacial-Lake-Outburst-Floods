import React from 'react'
import { getRiskColor, getRiskLevel } from '../utils'
import styles from './LakeModal.module.css'

function riskBarColor(score) {
  return getRiskColor(score)
}

export default function LakeModal({ lake, onClose }) {
  const maxRisk = Math.max(...lake.daily_risk.map((d) => d.risk_score))

  const alerts = [
    lake.trend === 'INCREASING' && {
      title: 'Risk Increase',
      desc: `Risk trend is increasing over ${lake.prediction_horizon_days}-day forecast window`,
      sev: 'high',
      time: '2 hours ago',
    },
    lake.structural_vulnerability > 0.5 && {
      title: 'High Structural Vulnerability',
      desc: `Dam vulnerability score: ${(lake.structural_vulnerability * 100).toFixed(0)}% — requires monitoring`,
      sev: 'medium',
      time: '5 hours ago',
    },
    {
      title: 'Forecast Updated',
      desc: 'Weather data refreshed from OpenWeatherMap API',
      sev: 'low',
      time: '8 hours ago',
    },
  ].filter(Boolean)

  return (
    <div
      className={styles.overlay}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className={styles.modal}>
        {/* Header */}
        <div className={styles.header}>
          <div>
            <div className={styles.title}>{lake.name}</div>
            <div className={styles.subtitle}>
              {lake.lake_id} · {lake.state}
            </div>
          </div>
          <div className={styles.headerRight}>
            <div
              className={styles.peakRisk}
              style={{ color: riskBarColor(maxRisk) }}
            >
              {(maxRisk * 100).toFixed(0)}% Peak Risk
            </div>
            <button className={styles.close} onClick={onClose}>✕</button>
          </div>
        </div>

        {/* Body */}
        <div className={styles.body}>
          {/* Meta grid */}
          <div className={styles.metaGrid}>
            {[
              ['Structural Vulnerability', `${(lake.structural_vulnerability * 100).toFixed(0)}%`, lake.structural_vulnerability > 0.5 ? 'var(--warning)' : 'var(--safe)'],
              ['Forecast Horizon', `${lake.prediction_horizon_days} days`, 'var(--cyan)'],
              ['Trend', lake.trend, lake.trend === 'INCREASING' ? 'var(--emergency)' : 'var(--safe)'],
              ['Confidence', `${(lake.confidence * 100).toFixed(0)}%`, 'var(--text)'],
            ].map(([label, value, color]) => (
              <div className={styles.metaItem} key={label}>
                <div className={styles.metaLabel}>{label}</div>
                <div className={styles.metaValue} style={{ color }}>{value}</div>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div className={styles.sectionLabel}>15-Day Risk Timeline</div>
          <div className={styles.timeline}>
            {lake.daily_risk.map((d) => (
              <div
                className={styles.timelineDay}
                key={d.day}
                title={`Day ${d.day}: ${(d.risk_score * 100).toFixed(0)}% (${d.risk_level}) | ${d.temperature_c?.toFixed(1)}°C | ${d.rain_mm?.toFixed(1)}mm rain`}
              >
                <div className={styles.barWrap}>
                  <div
                    className={styles.bar}
                    style={{
                      height: `${Math.max(d.risk_score * 100, 6)}%`,
                      background: riskBarColor(d.risk_score),
                    }}
                  />
                </div>
                <div className={styles.dayNum}>D{d.day}</div>
              </div>
            ))}
          </div>

          {/* Weather quick view for day 1 */}
          {lake.daily_risk[0] && (
            <div className={styles.weatherRow}>
              <div className={styles.weatherItem}>
                🌡 <strong>{lake.daily_risk[0].temperature_c?.toFixed(1)}°C</strong>
                <span>Today Temp</span>
              </div>
              <div className={styles.weatherItem}>
                🌧 <strong>{lake.daily_risk[0].rain_mm?.toFixed(1)} mm</strong>
                <span>Today Rain</span>
              </div>
              <div className={styles.weatherItem}>
                📊 <strong>{(lake.daily_risk[0].risk_score * 100).toFixed(0)}%</strong>
                <span>Today Risk</span>
              </div>
              <div className={styles.weatherItem}>
                🏷 <strong>{lake.daily_risk[0].risk_level}</strong>
                <span>Today Level</span>
              </div>
            </div>
          )}

          {/* Alerts */}
          <div className={styles.sectionLabel} style={{ marginTop: 24 }}>Recent Alerts</div>
          {alerts.map((a, i) => (
            <div className={styles.alertItem} key={i}>
              <div>
                <div className={styles.alertTitle}>{a.title}</div>
                <div className={styles.alertDesc}>{a.desc}</div>
                <div className={styles.alertTime}>🕐 {a.time}</div>
              </div>
              <div className={`${styles.alertBadge} ${styles[a.sev]}`}>{a.sev}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
