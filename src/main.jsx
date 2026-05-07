// ============================================
// main.jsx — Punto de entrada de React
// Monta el componente <App /> dentro del <div id="root">
// que está en index.html
// ============================================
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
