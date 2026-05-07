// ============================================
// KPICards — 4 tarjetas con conteos del backend
//
// Recibe los datos como props (los obtiene App.jsx con useApi).
// Es un componente "tonto": sólo presenta lo que le pasen.
// ============================================
function Card({ label, value, sub }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <p className="text-xs text-slate-500 uppercase tracking-wide">{label}</p>
      <p className="text-3xl font-bold text-slate-800 mt-1">
        {value ?? '—'}
        {sub && <span className="text-base font-normal text-slate-400 ml-1">{sub}</span>}
      </p>
    </div>
  )
}

export default function KPICards({ clientes, productos, pedidos, facturas }) {
  // Calcular cuántas facturas están pagadas
  const facturasPagadas = facturas?.data?.filter(f => f.pagada === 1).length ?? null

  return (
    <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <Card label="Clientes"          value={clientes?.count} />
      <Card label="Productos"         value={productos?.count} />
      <Card label="Pedidos"           value={pedidos?.count} />
      <Card label="Facturas pagadas"  value={facturasPagadas} sub={facturas?.count != null ? `/ ${facturas.count}` : ''} />
    </section>
  )
}
