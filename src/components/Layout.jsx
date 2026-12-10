import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'

const userLinks = [
  { to: '/dashboard', label: '🏠 Dashboard' },
  { to: '/bills', label: '🧾 Bills' },
  { to: '/insights', label: '📊 Insights' },
]

const adminLinks = [
  { to: '/admin', label: '📈 Overview' },
  { to: '/admin/users', label: '👥 Users' },
  { to: '/admin/bills', label: '🧾 All Bills' },
  { to: '/admin/categories', label: '🏷️ Categories' },
  { to: '/admin/announcements', label: '📢 Announcements' },
]

export default function Layout({ admin }) {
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
      <Sidebar
        theme={theme}
        toggleTheme={toggleTheme}
        links={admin ? adminLinks : userLinks}
        title={admin ? 'Admin Panel' : 'Bill Safe'}
      />
      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}