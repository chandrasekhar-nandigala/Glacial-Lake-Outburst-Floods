import React from 'react'
import styles from './Navbar.module.css'

export default function Navbar({ activePage, onNavigate }) {
  return (
    <nav className={styles.nav}>
      <a className={styles.logo} href="#" onClick={(e) => { e.preventDefault(); onNavigate('home') }}>
        <div className={styles.logoIcon}>🏔</div>
        GLOF·EWS
      </a>

      <div className={styles.links}>
        {[
          ['home', 'Home'],
          ['dashboard', 'Dashboard'],
          ['architecture', 'Architecture'],
          ['challenge', 'Challenge'],
        ].map(([id, label]) => (
          <button
            key={id}
            className={`${styles.link} ${activePage === id ? styles.active : ''}`}
            onClick={() => onNavigate(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={styles.live}>
        <div className={styles.pulseDot} />
        LIVE MONITORING
      </div>
    </nav>
  )
}
