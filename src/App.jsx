import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Layout from './components/Layout.jsx'
import Bills from './pages/Bills.jsx'
import Insights from './pages/Insights.jsx'
import AdminRoute from './components/AdminRoute.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import AdminUsers from './pages/AdminUsers.jsx'
import AdminBills from './pages/AdminBills.jsx'
import AdminCategories from './pages/AdminCategories.jsx'
import AdminAnnouncements from './pages/AdminAnnouncements.jsx'
import BillDetail from './pages/BillDetail.jsx'


export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/bills" element={<Bills />} />
        <Route path="/bills/:id" element={<BillDetail />} />
        <Route path="/insights" element={<Insights />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
      <Route
        element={
          <AdminRoute>
            <Layout admin />
          </AdminRoute>
        }
      >
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route path="/admin/bills" element={<AdminBills />} />
        <Route path="/admin/categories" element={<AdminCategories />} />
        <Route path="/admin/announcements" element={<AdminAnnouncements />} />
      </Route>
    </Routes>
  )
}