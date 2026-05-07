// ============================================
// useToast — Gestor simple de notificaciones
// Devuelve { toast, showToast } para usar desde cualquier componente.
// El toast desaparece automáticamente tras 2.5s.
// ============================================
import { useState, useCallback, useRef } from 'react'

export function useToast() {
  // toast = null | { message: string, type: 'success' | 'error' }
  const [toast, setToast] = useState(null)
  const timeoutRef = useRef(null)

  const showToast = useCallback((message, type = 'success') => {
    // Si ya había un toast, cancelamos su timeout para que no se pise
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setToast({ message, type })
    timeoutRef.current = setTimeout(() => setToast(null), 2500)
  }, [])

  return { toast, showToast }
}
