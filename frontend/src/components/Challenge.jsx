import React from 'react'
import styles from './Challenge.module.css'

const FACTS = [
  ['5,000+', 'Glacial lakes in HKH region at risk'],
  ['≤4hrs', 'Warning time before catastrophic breach'],
  ['50M+', 'People downstream at risk in South Asia'],
  ['3×', 'GLOF frequency increase since 1990'],
]

const BARS = [
  { label: 'Water Volume', val: 85, color: 'var(--emergency)' },
  { label: 'Dam Integrity', val: 30, color: 'var(--safe)' },
  { label: 'Overall Risk', val: 72, color: 'var(--warning)' },
]

export default function Challenge() {
  return (
    <section id="challenge" className={styles.section}>
      <div className={styles.sectionHeader}>
        <div className={styles.tag}>The Challenge</div>
        <h2 className={styles.title}>
          Understanding the{' '}
          <span style={{ color: 'var(--emergency)' }}>GLOF Threat</span>
        </h2>
        <p className={styles.sub}>
          Glacial Lake Outburst Floods represent one of the most dangerous and
          unpredictable natural hazards in mountain regions worldwide.
        </p>
      </div>

      <div className={styles.grid}>
        {/* Diagram */}
        <div className={styles.diagram}>
          <div className={styles.diagramTitle}>
            Glacial Lake Outburst Flood (GLOF) Danger: Cross-Section
          </div>
          <svg viewBox="0 0 400 180" className={styles.svg}>
            <defs>
              <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0a1628" />
                <stop offset="100%" stopColor="#0d2040" />
              </linearGradient>
              <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1a6b9e" />
                <stop offset="100%" stopColor="#0d4a73" />
              </linearGradient>
              <linearGradient id="iceGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#c8e8ff" />
                <stop offset="100%" stopColor="#8bc8ee" />
              </linearGradient>
            </defs>
            <rect width="400" height="180" fill="url(#skyGrad)" />
            <polygon
              points="0,180 60,60 120,100 180,40 240,90 300,50 360,80 400,60 400,180"
              fill="#1a2840"
            />
            <polygon points="140,100 180,40 220,90" fill="url(#iceGrad)" opacity="0.8" />
            <polygon points="280,60 300,50 320,65" fill="url(#iceGrad)" opacity="0.6" />
            <ellipse cx="160" cy="148" rx="80" ry="22" fill="url(#waterGrad)" />
            <ellipse cx="160" cy="145" rx="80" ry="16" fill="#1e7ab8" opacity="0.7" />
            <line x1="80" y1="130" x2="240" y2="130" stroke="#00d4ff" strokeWidth="1.5" strokeDasharray="4,3" opacity="0.8" />
            <text x="250" y="134" fill="#00d4ff" fontSize="7" fontFamily="monospace">HIGH WATER LEVEL</text>
            <polygon points="240,180 260,125 280,180" fill="#8a7060" />
            <circle cx="265" cy="122" r="8" fill="rgba(255,59,59,0.3)" stroke="#ff3b3b" strokeWidth="1.5" />
            <text x="276" y="110" fill="#ff3b3b" fontSize="7" fontFamily="monospace">DANGER ZONE</text>
            <path
              d="M265 140 Q290 155 310 165 Q340 175 380 178"
              stroke="#ff6b6b"
              strokeWidth="2"
              fill="none"
              strokeDasharray="5,3"
              opacity="0.8"
            />
            {[310, 340, 370].map((x) => (
              <polygon key={x} points={`${x},162 ${x - 4},170 ${x + 4},170`} fill="#ff6b6b" opacity="0.7" />
            ))}
            <text x="290" y="178" fill="#ff6b6b" fontSize="7" fontFamily="monospace">POTENTIAL FLOOD PATH</text>
          </svg>

          {/* Risk bars */}
          <div className={styles.riskBars}>
            {BARS.map((b) => (
              <div key={b.label}>
                <div className={styles.barLabel}>
                  <span>{b.label}</span>
                  <span style={{ color: b.color }}>{b.val}%</span>
                </div>
                <div className={styles.barTrack}>
                  <div
                    className={styles.barFill}
                    style={{ width: `${b.val}%`, background: b.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Text */}
        <div className={styles.text}>
          <h2 className={styles.textTitle}>
            Why GLOFs are <span style={{ color: 'var(--emergency)' }}>Deadly</span>
          </h2>
          <p className={styles.textPara}>
            Glacial lakes form behind unstable ice or moraine dams. As glaciers melt
            due to climate change, these lakes grow rapidly and can breach with little
            warning, releasing catastrophic volumes of water downstream.
          </p>
          <p className={styles.textPara}>
            Traditional monitoring relies on ground teams in remote, dangerous terrain —
            making real-time risk assessment nearly impossible without satellite
            intelligence and automated AI systems.
          </p>
          <div className={styles.factGrid}>
            {FACTS.map(([n, d]) => (
              <div className={styles.factItem} key={n}>
                <div className={styles.factNum}>{n}</div>
                <div className={styles.factDesc}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
