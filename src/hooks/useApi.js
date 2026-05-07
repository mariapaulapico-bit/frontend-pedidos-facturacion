// ============================================
// useApi — Hook reusable para llamadas GET
//
// En vez de repetir useState(loading), useState(error), useState(data)
// y un useEffect en cada componente, lo encapsulo aquí.
//
// Uso:
//   const { data, loading, error, refetch } = useApi('/api/v1/clientes')
// ============================================
import { useState, useEffect, useCallback } from 'react'
import { apiCall } from '../api/client'

export function useApi(path) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // useCallback evita recrear la función en cada render. Importante porque
  // la pasamos como dependencia del useEffect — si no la memoizamos, el
  // efecto correría en bucle.
  const fetchData = useCallback(async () => {
    if (!path) return
    setLoading(true)
    setError(null)
    try {
      const result = await apiCall(path)
      setData(result)
    } catch (err) {
      setError(err.message)
      setData(null)
    } finally {
      setLoading(false)
    }
  }, [path])

  // Cuando cambia el path, vuelve a hacer el GET
  useEffect(() => {
    fetchData()
  }, [fetchData])

  // Devolvemos refetch para que el componente pueda refrescar a demanda
  // (después de crear, eliminar, click en "Actualizar", etc.)
  return { data, loading, error, refetch: fetchData }
}
