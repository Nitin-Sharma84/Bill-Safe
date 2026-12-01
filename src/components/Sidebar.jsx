import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Sidebar({ theme, toggleTheme }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <aside className="sidebar">
      <div className="brand">
        <span>🛡️</span>
        <h3>Bill Safe</h3>
      </div>

      <nav className="side-links">
        <NavLink to="/dashboard">🏠 Dashboard</NavLink>
        <NavLink to="/bills">🧾 Bills</NavLink>
      </nav>

      <div className="side-bottom">
        <button className="secondary" onClick={toggleTheme}>
          {theme === 'dark' ? '☀️ Light mode' : '🌙 Dark mode'}
        </button>
        <div className="user-box">
          <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
          <span>{user.name}</span>
        </div>
        <button className="danger" onClick={handleLogout}>Logout</button>
      </div>
    </aside>
  )
}