// ============================================
// useHealth — Verifica que el backend está vivo
// Hace polling cada 30s para que si el backend se cae, el indicador
// del header se ponga en rojo automáticamente.
// ============================================
import { useState, useEffect } from 'react'
import { API_URL } from '../api/client'

export function useHealth() {
  // 'unknown' | 'up' | 'down'
  const [status, setStatus] = useState('unknown')

  useEffect(() => {
    let cancelled = false

    const check = async () => {
      try {
        const res = await fetch(API_URL + '/health')
        if (!cancelled) setStatus(res.ok ? 'up' : 'down')
      } catch {
        if (!cancelled) setStatus('down')
      }
    }

    check() // ejecuta inmediatamente
    const id = setInterval(check, 30000) // y cada 30s

    // Cleanup: si el componente se desmonta, paramos el intervalo
    return () => {
      cancelled = true
      clearInterval(id)
    }
  }, [])

  return status
}
