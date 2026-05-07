// ============================================
// LoadingSpinner — Spinner reutilizable
// Componente "tonto" (presentational): no tiene lógica, sólo recibe props.
// ============================================
export default function LoadingSpinner({ message = 'Cargando…' }) {
  return (
    <div className="text-center py-12 text-slate-500">
      <div className="inline-block animate-spin rounded-full h-8 w-8 border-2 border-slate-300 border-t-slate-700"></div>
      <p className="mt-3 text-sm">{message}</p>
    </div>
  )
}
