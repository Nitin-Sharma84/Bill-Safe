import { useState } from 'react'
import { getUsers, getAllBills } from '../utils/userStore.js'
import WarrantyBadge from '../components/WarrantyBadge.jsx'

export default function AdminBills() {
  const users = getUsers().filter((u) => u.role !== 'admin')
  const [userId, setUserId] = useState('all')
  const [search, setSearch] = useState('')

  const bills = getAllBills().filter((b) =>
    users.some((u) => u.id === b.userId)
  )

  const filtered = bills.filter((b) => {
    const matchUser = userId === 'all' || b.userId === Number(userId)
    const matchSearch = (b.title + ' ' + b.shop)
      .toLowerCase()
      .includes(search.toLowerCase())
    return matchUser && matchSearch
  })

  const total = filtered.reduce((sum, b) => sum + b.amount, 0)

  function userName(id) {
    const u = users.find((x) => x.id === id)
    return u ? u.name : 'Unknown'
  }

  return (
    <div>
      <h2>All Bills</h2>
      <p className="muted">View only. Admin cannot edit bills.</p>

      <div className="inline-form">
        <input
          placeholder="Search by title or shop..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={userId} onChange={(e) => setUserId(e.target.value)}>
          <option value="all">All users</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>{u.name}</option>
          ))}
        </select>
      </div>

      <p>
        {filtered.length} bills | Total: ₹{total.toLocaleString('en-IN')}
      </p>

      {filtered.length === 0 ? (
        <p className="muted">No bills found.</p>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Title</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Date</th>
                <th>Warranty</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id}>
                  <td>{userName(b.userId)}</td>
                  <td>{b.title}</td>
                  <td>₹{b.amount.toLocaleString('en-IN')}</td>
                  <td>{b.category}</td>
                  <td>{b.purchaseDate}</td>
                  <td><WarrantyBadge date={b.warrantyExpiry} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}