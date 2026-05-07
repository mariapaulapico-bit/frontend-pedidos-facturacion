// ============================================
// App.jsx — Componente raíz
//
// Su trabajo es:
// 1. Mantener el estado global de la app (qué tab, qué búsqueda, modal)
// 2. Orquestar las llamadas a la API vía hooks
// 3. Pasarle props a los componentes hijos
// 4. Manejar las acciones (crear, eliminar, refrescar)
//
// Los componentes hijos no saben nada del backend ni del estado global.
// Sólo reciben datos y disparan callbacks.
// ============================================
import { useState } from 'react'
import { useApi } from './hooks/useApi'
import { useToast } from './hooks/useToast'
import { apiCall } from './api/client'
import { TABLES } from './config/tables'

import Header from './components/Header'
import KPICards from './components/KPICards'
import Tabs from './components/Tabs'
import SearchBar from './components/SearchBar'
import DataTable from './components/DataTable'
import NewClientModal from './components/NewClientModal'
import Toast from './components/Toast'

export default function App() {
  // ============================================
  // Estado de UI
  // ============================================
  const [activeTab, setActiveTab] = useState('clientes')
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)

  // ============================================
  // Estado de datos (vía hooks)
  // ============================================
  // Para los KPIs: hago las 4 llamadas en paralelo automáticamente
  // (cada useApi es independiente y se ejecuta de inmediato)
  const clientesQuery  = useApi('/api/v1/clientes')
  const productosQuery = useApi('/api/v1/productos')
  const pedidosQuery   = useApi('/api/v1/pedidos')
  const facturasQuery  = useApi('/api/v1/facturas')

  // Mapeo para acceder a la query activa según la tab actual
  // Esto evita un switch/case feo y hace el código declarativo
  const queries = {
    clientes:  clientesQuery,
    productos: productosQuery,
    pedidos:   pedidosQuery,
    facturas:  facturasQuery
  }
  const currentQuery = queries[activeTab]
  const currentConfig = TABLES[activeTab]

  // ============================================
  // Toast manager
  // ============================================
  const { toast, showToast } = useToast()

  // ============================================
  // Acciones
  // ============================================

  // Refrescar TODO (botón "Actualizar")
  const refreshAll = () => {
    clientesQuery.refetch()
    productosQuery.refetch()
    pedidosQuery.refetch()
    facturasQuery.refetch()
  }

  // Cambiar de tab limpia el buscador para no confundir al usuario
  const handleTabChange = (tab) => {
    setActiveTab(tab)
    setSearch('')
  }

  // Cliente recién creado: refrescar tab clientes + KPI de clientes
  const handleClientCreated = () => {
    showToast('✅ Cliente creado')
    clientesQuery.refetch()
  }

  // Eliminar cliente: confirma, llama DELETE, refresca
  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar este cliente?')) return
    try {
      await apiCall(`/api/v1/clientes/${id}`, { method: 'DELETE' })
      showToast('🗑️ Cliente eliminado')
      clientesQuery.refetch()
    } catch (err) {
      showToast('❌ ' + err.message, 'error')
    }
  }

  // ============================================
  // Render
  // ============================================
  return (
    <div className="bg-slate-50 min-h-screen">
      <Header onRefresh={refreshAll} />

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-6">
        <KPICards
          clientes={clientesQuery.data}
          productos={productosQuery.data}
          pedidos={pedidosQuery.data}
          facturas={facturasQuery.data}
        />

        <Tabs activeTab={activeTab} onChange={handleTabChange} />

        <SearchBar
          search={search}
          onSearchChange={setSearch}
          canCreate={currentConfig.canCreate}
          onNew={() => setModalOpen(true)}
        />

        <DataTable
          config={currentConfig}
          data={currentQuery.data?.data || []}
          loading={currentQuery.loading}
          error={currentQuery.error}
          search={search}
          onDelete={handleDelete}
        />
      </main>

      <NewClientModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreated={handleClientCreated}
      />

      <Toast toast={toast} />
    </div>
  )
}
