// All API calls go through Vite's proxy (/api → http://localhost:8000/api)
// So in production, set VITE_API_BASE to your actual backend URL

const API_BASE = import.meta.env.VITE_API_BASE || ''

export async function fetchLakesForecast() {
  const response = await fetch(`${API_BASE}/api/lakes/forecast`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
  })

  if (!response.ok) {
    const text = await response.text()
    throw new Error(`Server responded with ${response.status}: ${text}`)
  }

  const data = await response.json()
  return data
}

export async function checkHealth() {
  const response = await fetch(`${API_BASE}/`, {
    method: 'GET',
  })
  if (!response.ok) throw new Error('Backend unreachable')
  return response.json()
}
