export function getRiskLevel(score) {
  if (score < 0.25) return 'SAFE'
  if (score < 0.5) return 'WATCH'
  if (score < 0.75) return 'WARNING'
  return 'EMERGENCY'
}

export function getRiskColor(score) {
  if (score < 0.25) return 'var(--safe)'
  if (score < 0.5) return 'var(--watch)'
  if (score < 0.75) return 'var(--warning)'
  return 'var(--emergency)'
}

export function getLevelColor(level) {
  return {
    SAFE: 'var(--safe)',
    WATCH: 'var(--watch)',
    WARNING: 'var(--warning)',
    EMERGENCY: 'var(--emergency)',
  }[level] || 'var(--muted)'
}

export function getPeakRisk(lake) {
  if (!lake.daily_risk || lake.daily_risk.length === 0) return 0
  return Math.max(...lake.daily_risk.map((d) => d.risk_score))
}

export function formatTime(date) {
  if (!date) return '—'
  return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
}
