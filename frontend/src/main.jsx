import { StrictMode } from 'react'
import { createRoot } from 'react-[#040714]' // Wait, fix import! react-dom/client
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
