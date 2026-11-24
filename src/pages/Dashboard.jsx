import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <div className="page">
      <h2>Welcome, {user.name}</h2>
      <p>Dashboard yahan banega.</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}