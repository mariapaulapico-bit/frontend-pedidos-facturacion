# 📊 Frontend - Dashboard Pedidos y Facturación
> 🔗 **Backend relacionado:** [microservicio-pedidos-facturacion](https://github.com/mariapaulapico-bit/microservicio-pedidos-facturacion)
Dashboard React + Vite que consume el microservicio de pedidos y facturación.

## 🚀 Cómo correrlo

### 1. Asegúrate que el backend esté corriendo

```bash
# En otra terminal, en la carpeta del microservicio:
npm start
```
Debe estar disponible en `http://localhost:3000`.

### 2. Instala dependencias del frontend

```bash
npm install
```

### 3. Arranca el servidor de desarrollo

```bash
npm run dev
```

Vite abrirá el navegador automáticamente en `http://localhost:5173`.

## 🛠️ Scripts disponibles

| Comando            | Qué hace                                           |
|--------------------|----------------------------------------------------|
| `npm run dev`      | Arranca el servidor de desarrollo con hot reload   |
| `npm run build`    | Genera el build de producción en `dist/`           |
| `npm run preview`  | Sirve el build para verificar antes de desplegar   |

## ⚙️ Configuración

La URL del backend se configura en `.env`:

```
VITE_API_URL=http://localhost:3000
```

## 📁 Estructura

```
frontend/
├── index.html              # Entry HTML
├── vite.config.js          # Config de Vite
├── tailwind.config.js      # Config de Tailwind
├── postcss.config.js       # Config de PostCSS
├── package.json
├── .env                    # URL del backend
└── src/
    ├── main.jsx            # Punto de entrada de React
    ├── App.jsx             # Componente raíz (orquestador)
    ├── index.css           # Tailwind directives
    ├── api/
    │   └── client.js       # Cliente HTTP centralizado
    ├── hooks/
    │   ├── useApi.js       # Hook reusable: GET con loading/error
    │   ├── useHealth.js    # Hook: estado del backend con polling
    │   └── useToast.js     # Hook: notificaciones temporales
    ├── components/
    │   ├── Header.jsx          # Barra superior + estado API
    │   ├── KPICards.jsx        # 4 tarjetas con conteos
    │   ├── Tabs.jsx            # Navegación entre recursos
    │   ├── SearchBar.jsx       # Búsqueda + botón "+ Nuevo"
    │   ├── DataTable.jsx       # Tabla genérica reutilizable
    │   ├── NewClientModal.jsx  # Modal de crear cliente
    │   ├── Toast.jsx           # Notificación temporal
    │   └── LoadingSpinner.jsx  # Spinner reutilizable
    └── config/
        └── tables.js       # Config declarativa de columnas
```

## 🌐 Endpoints consumidos

| Endpoint                       | Uso                          |
|--------------------------------|------------------------------|
| `GET /health`                  | Indicador de "API en línea"  |
| `GET /api/v1/clientes`         | KPI + tabla                  |
| `GET /api/v1/productos`        | KPI + tabla                  |
| `GET /api/v1/pedidos`          | KPI + tabla                  |
| `GET /api/v1/facturas`         | KPI (pagadas/total) + tabla  |
| `POST /api/v1/clientes`        | Crear cliente                |
| `DELETE /api/v1/clientes/:id`  | Eliminar cliente             |
