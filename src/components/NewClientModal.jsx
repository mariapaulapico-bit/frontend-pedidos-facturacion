// ============================================
// NewClientModal — Modal de creación de cliente
//
// Es un componente "controlado": se abre/cierra desde el padre vía
// prop `open`. Cuando el usuario guarda, llama `onSubmit(data)` y deja
// que el padre decida qué hacer (llamar a la API, refrescar lista, etc.).
// ============================================
import { useState, useEffect } from 'react'
import { apiCall } from '../api/client'

export default function NewClientModal({ open, onClose, onCreated }) {
  // Un único estado para los 4 campos del formulario
  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', direccion: '' })
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)

  // Cuando el modal se abre, resetear el form (por si quedó data de antes)
  useEffect(() => {
    if (open) {
      setForm({ nombre: '', email: '', telefono: '', direccion: '' })
      setError(null)
    }
  }, [open])

  if (!open) return null  // si no está abierto, no renderiza nada

  // Handler genérico para cualquier input: usa el name del input como key
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setSaving(true)
    try {
      const result = await apiCall('/api/v1/clientes', {
        method: 'POST',
        body: JSON.stringify(form)
      })
      onCreated(result.data)  // avisa al padre que se creó algo
      onClose()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 px-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="bg-white rounded-xl max-w-md w-full p-6">
        <h2 className="text-lg font-bold text-slate-800 mb-4">Nuevo cliente</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <Field label="Nombre *" name="nombre"       value={form.nombre}    onChange={handleChange} required />
          <Field label="Email *"  name="email"        value={form.email}     onChange={handleChange} required type="email" />
          <Field label="Teléfono" name="telefono"     value={form.telefono}  onChange={handleChange} />
          <Field label="Dirección" name="direccion"   value={form.direccion} onChange={handleChange} />

          {error && (
            <div className="bg-red-50 text-red-700 text-xs px-3 py-2 rounded">{error}</div>
          )}

          <div className="flex gap-2 justify-end pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg">
              Cancelar
            </button>
            <button type="submit" disabled={saving} className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50">
              {saving ? 'Guardando…' : 'Guardar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// Sub-componente local: un campo de formulario
function Field({ label, ...props }) {
  return (
    <div>
      <label className="block text-xs font-medium text-slate-600 mb-1">{label}</label>
      <input {...props} className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-slate-400" />
    </div>
  )
}
