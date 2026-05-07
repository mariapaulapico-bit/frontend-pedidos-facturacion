// ============================================
// Toast — Notificación temporal en la esquina inferior derecha
// Si toast es null, no renderiza nada (return null).
// ============================================
export default function Toast({ toast }) {
  if (!toast) return null

  const bgColor = toast.type === 'error' ? 'bg-red-600' : 'bg-slate-800'

  return (
    <div className={`fixed bottom-4 right-4 ${bgColor} text-white px-4 py-2 rounded-lg text-sm shadow-lg z-50`}>
      {toast.message}
    </div>
  )
}
