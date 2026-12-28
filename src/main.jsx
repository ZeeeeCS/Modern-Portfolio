// Mounts the React portfolio app and loads its global styles.
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

// Attach the app to the root element declared in index.html.
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
