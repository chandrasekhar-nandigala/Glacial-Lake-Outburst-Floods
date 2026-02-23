import { useState, useEffect, useCallback } from 'react'
import { fetchLakesForecast } from '../api'

export function useLakesForecast() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [lastUpdated, setLastUpdated] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchLakesForecast()
      // filter out errored lakes but keep the rest
      const valid = result.filter((r) => !r.error)
      const failed = result.filter((r) => r.error)
      if (failed.length > 0) {
        console.warn(`${failed.length} lake(s) returned errors:`, failed)
      }
      setData(valid)
      setLastUpdated(new Date())
    } catch (err) {
      setError(err.message || 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  return { data, loading, error, refetch: load, lastUpdated }
}
