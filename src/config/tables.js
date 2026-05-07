// ============================================
// Configuración declarativa de las 4 tablas
//
// En vez de tener 4 componentes <TablaClientes>, <TablaProductos>, etc.,
// tengo UN <DataTable /> genérico que lee este config.
// Para agregar un recurso nuevo, sólo agrego una entrada aquí.
// ============================================

// Helper para formatear precios en pesos colombianos
const fmtMoney = (v) => '$' + Number(v).toLocaleString('es-CO')

// Helper para mostrar estado de factura
const fmtPagada = (v) => v === 1 ? '✅ Pagada' : '⏳ Pendiente'

export const TABLES = {
  clientes: {
    label: 'Clientes',
    endpoint: '/api/v1/clientes',
    columns: [
      { key: 'id',        label: 'ID' },
      { key: 'nombre',    label: 'Nombre' },
      { key: 'email',     label: 'Email' },
      { key: 'telefono',  label: 'Teléfono' },
      { key: 'direccion', label: 'Dirección' }
    ],
    searchFields: ['nombre', 'email', 'telefono', 'direccion'],
    canCreate: true,    // muestra botón "+ Nuevo"
    canDelete: true     // muestra botón eliminar por fila
  },
  productos: {
    label: 'Productos',
    endpoint: '/api/v1/productos',
    columns: [
      { key: 'id',          label: 'ID' },
      { key: 'nombre',      label: 'Nombre' },
      { key: 'descripcion', label: 'Descripción' },
      { key: 'precio',      label: 'Precio', format: fmtMoney },
      { key: 'stock',       label: 'Stock' }
    ],
    searchFields: ['nombre', 'descripcion'],
    canCreate: false,
    canDelete: false
  },
  pedidos: {
    label: 'Pedidos',
    endpoint: '/api/v1/pedidos',
    columns: [
      { key: 'id',              label: 'ID' },
      { key: 'cliente_nombre',  label: 'Cliente' },
      { key: 'fecha_pedido',    label: 'Fecha' },
      { key: 'estado',          label: 'Estado' },
      { key: 'total',           label: 'Total', format: fmtMoney }
    ],
    searchFields: ['cliente_nombre', 'estado'],
    canCreate: false,
    canDelete: false
  },
  facturas: {
    label: 'Facturas',
    endpoint: '/api/v1/facturas',
    columns: [
      { key: 'id',                 label: 'ID' },
      { key: 'cliente_nombre',     label: 'Cliente' },
      { key: 'fecha_emision',      label: 'Emisión' },
      { key: 'fecha_vencimiento',  label: 'Vencimiento' },
      { key: 'monto_total',        label: 'Monto', format: fmtMoney },
      { key: 'pagada',             label: 'Estado', format: fmtPagada }
    ],
    searchFields: ['cliente_nombre'],
    canCreate: false,
    canDelete: false
  }
}

// Lista de keys ordenadas, para iterar tabs en el orden correcto
export const TAB_KEYS = ['clientes', 'productos', 'pedidos', 'facturas']
