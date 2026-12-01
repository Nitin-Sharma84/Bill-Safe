import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'

export default function Layout() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('bs_theme') || 'light'
  )

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('bs_theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <div className="app-shell">
      <Sidebar theme={theme} toggleTheme={toggleTheme} />
      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}