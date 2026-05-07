// ============================================
// SearchBar — Input de búsqueda + botón "+ Nuevo"
// El botón sólo aparece si la tab activa lo permite (canCreate)
// ============================================
export default function SearchBar({ search, onSearchChange, canCreate, onNew }) {
  return (
    <section className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
      <input
        type="text"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="🔍 Buscar..."
        className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm w-full sm:max-w-xs focus:outline-none focus:border-slate-400"
      />
      {canCreate && (
        <button
          onClick={onNew}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
        >
          + Nuevo
        </button>
      )}
    </section>
  )
}
