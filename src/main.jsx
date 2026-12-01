import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import './index.css'
import { BillProvider } from './context/BillContext.jsx'
import Bills from './pages/Bills.jsx'
import Layout from './components/Layout.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <BillProvider>
          <App />
        </BillProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
)