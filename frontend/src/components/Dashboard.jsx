import React, { useState } from 'react'
import { useLakesForecast } from '../hooks/useLakesForecast'
import { getRiskColor, getRiskLevel, getPeakRisk, formatTime } from '../utils'
import LakeModal from './LakeModal'
import styles from './Dashboard.module.css'

const LEVELS = ['ALL', 'EMERGENCY', 'WARNING', 'WATCH', 'SAFE']

export default function Dashboard() {
  const { data, loading, error, refetch, lastUpdated } = useLakesForecast()
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('ALL')
  const [spinning, setSpinning] = useState(false)

  const handleRefresh = async () => {
    setSpinning(true)
    await refetch()
    setSpinning(false)
  }

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `glof-forecast-${Date.now()}.json`
    a.click()
  }

  // Count per level
  const counts = data.reduce(
    (acc, lake) => {
      const lvl = getRiskLevel(getPeakRisk(lake))
      acc[lvl] = (acc[lvl] || 0) + 1
      return acc
    },
    { SAFE: 0, WATCH: 0, WARNING: 0, EMERGENCY: 0 }
  )

  const filtered =
    filter === 'ALL'
      ? data
      : data.filter((l) => getRiskLevel(getPeakRisk(l)) === filter)

  return (
    <>
      <div className={styles.card}>
        {/* Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.toolbarLeft}>
            <div className={styles.icon}>⚠️</div>
            <div>
              <div className={styles.toolTitle}>GLOF Monitor</div>
              <div className={styles.toolSub}>Real-time Dashboard</div>
            </div>
          </div>
          <div className={styles.toolbarRight}>
            {lastUpdated && (
              <span className={styles.lastUpdated}>
                Updated {formatTime(lastUpdated)}
              </span>
            )}
            <div className={styles.filterGroup}>
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  className={`${styles.filterBtn} ${filter === lvl ? styles.filterActive : ''}`}
                  onClick={() => setFilter(lvl)}
                  style={filter === lvl && lvl !== 'ALL' ? { borderColor: getRiskColor(lvl === 'SAFE' ? 0 : lvl === 'WATCH' ? 0.3 : lvl === 'WARNING' ? 0.6 : 0.8), color: getRiskColor(lvl === 'SAFE' ? 0 : lvl === 'WATCH' ? 0.3 : lvl === 'WARNING' ? 0.6 : 0.8) } : {}}
                >
                  {lvl}
                </button>
              ))}
            </div>
            <button className={styles.btnExport} onClick={handleExport} disabled={!data.length}>
              ↑ Export
            </button>
            <button
              className={`${styles.btnRefresh} ${spinning ? styles.spinning : ''}`}
              onClick={handleRefresh}
            >
              {spinning ? '⟳' : '↻'} Refresh
            </button>
          </div>
        </div>

        {/* Status counts */}
        <div className={styles.statusBar}>
          {['SAFE', 'WATCH', 'WARNING', 'EMERGENCY'].map((lvl) => (
            <div
              key={lvl}
              className={styles.statusItem}
              onClick={() => setFilter(filter === lvl ? 'ALL' : lvl)}
            >
              <div
                className={styles.statusCount}
                style={{ color: `var(--${lvl.toLowerCase()})` }}
              >
                {counts[lvl] || 0}
              </div>
              <div className={styles.statusName}>{lvl}</div>
            </div>
          ))}
        </div>

        {/* Content */}
        {loading && (
          <div className={styles.centerState}>
            <div className={styles.spinner} />
            <div className={styles.loadingText}>Fetching forecast data...</div>
            <div className={styles.loadingSub}>
              Connecting to FastAPI backend at <code>/api/lakes/forecast</code>
            </div>
          </div>
        )}

        {error && !loading && (
          <div className={styles.centerState}>
            <div className={styles.errorIcon}>⚠</div>
            <div className={styles.errorTitle}>Backend Unavailable</div>
            <div className={styles.errorDesc}>
              The API request to <code>/api/lakes/forecast</code> failed.
              <br />
              Make sure your FastAPI server is running:
            </div>
            <code className={styles.codeBlock}>
              uvicorn main:app --reload --port 8000
            </code>
            <div className={styles.errorDetail}>{error}</div>
            <button className={styles.btnRefresh} onClick={handleRefresh}>
              ↻ Retry Connection
            </button>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className={styles.tableHeader}>
              <span>Lake</span>
              <span>Region</span>
              <span>Peak Risk</span>
              <span>Status</span>
              <span>Trend</span>
            </div>

            {filtered.length === 0 ? (
              <div className={styles.centerState}>
                <div style={{ fontSize: 32 }}>🔍</div>
                <div>No lakes match this filter</div>
              </div>
            ) : (
              filtered.map((lake) => {
                const peak = getPeakRisk(lake)
                const lvl = getRiskLevel(peak)
                return (
                  <div
                    className={styles.lakeRow}
                    key={lake.lake_id}
                    onClick={() => setSelected(lake)}
                  >
                    <div>
                      <div className={styles.lakeName}>{lake.name}</div>
                      <div className={styles.lakeId}>{lake.lake_id}</div>
                    </div>
                    <div className={styles.lakeRegion}>📍 {lake.state}</div>
                    <div
                      className={styles.lakeRisk}
                      style={{ color: getRiskColor(peak) }}
                    >
                      {(peak * 100).toFixed(0)}%
                    </div>
                    <div>
                      <span className={`${styles.badge} ${styles[lvl]}`}>
                        {lvl}
                      </span>
                    </div>
                    <div className={styles.trend}>
                      {lake.trend === 'INCREASING' ? (
                        <span style={{ color: 'var(--emergency)' }}>↗</span>
                      ) : (
                        <span style={{ color: 'var(--muted)' }}>—</span>
                      )}
                    </div>
                  </div>
                )
              })
            )}
          </>
        )}
      </div>

      {selected && (
        <LakeModal lake={selected} onClose={() => setSelected(null)} />
      )}
    </>
  )
}
