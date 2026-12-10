import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { getUsers, getAllBills } from '../utils/userStore.js'
import { categoryTotals } from '../utils/insights.js'

export default function AdminDashboard() {
  const users = getUsers().filter((u) => u.role !== 'admin')
  const ids = users.map((u) => u.id)
  const bills = getAllBills().filter((b) => ids.includes(b.userId))

  const totalSpend = bills.reduce((sum, b) => sum + b.amount, 0)
  const blocked = users.filter((u) => u.blocked).length
  const catData = categoryTotals(bills)

  return (
    <div>
      <h2>Admin Overview</h2>

      <div className="stat-grid">
        <div className="stat-card">
          <p>Total Users</p>
          <h3>{users.length}</h3>
        </div>
        <div className="stat-card">
          <p>Blocked Users</p>
          <h3>{blocked}</h3>
        </div>
        <div className="stat-card">
          <p>Total Bills</p>
          <h3>{bills.length}</h3>
        </div>
        <div className="stat-card">
          <p>Total Spend</p>
          <h3>₹{totalSpend.toLocaleString('en-IN')}</h3>
        </div>
      </div>

      <div className="chart-card">
        <h4>Spend by category (all users)</h4>
        {catData.length === 0 ? (
          <p className="muted">No bills yet.</p>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={catData}>
              <XAxis dataKey="name" tick={{ fill: 'var(--muted)' }} />
              <YAxis tick={{ fill: 'var(--muted)' }} />
              <Tooltip />
              <Bar dataKey="value" fill="#5c7cfa" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  )
}