import { useState } from 'react'
import {
  getUsers,
  getAllBills,
  toggleBlock,
  deleteUser,
} from '../utils/userStore.js'
import ConfirmModal from '../components/ConfirmModal.jsx'



function loadUsers() {
  return getUsers().filter((u) => u.role !== 'admin')
}

export default function AdminUsers() {
  const [users, setUsers] = useState(loadUsers)
  const [search, setSearch] = useState('')
  const bills = getAllBills()
  const [deleteTarget, setDeleteTarget] = useState(null)

  function handleBlock(id) {
    toggleBlock(id)
    setUsers(loadUsers())
  }

  function handleDelete(id) {
    setDeleteTarget(id)
  }

  function confirmDelete() {
    deleteUser(deleteTarget)
    setUsers(loadUsers())
    setDeleteTarget(null)
  }

  const filtered = users.filter((u) =>
    (u.name + ' ' + u.email).toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      {deleteTarget && (
        <ConfirmModal
          title="Delete user?"
          message="This user and all their bills will be deleted permanently."
          onConfirm={confirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
      <h2>Manage Users</h2>

      <input
        className="search"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <p className="muted">No users found.</p>
      ) : (
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Bills</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{bills.filter((b) => b.userId === u.id).length}</td>
                  <td>
                    <span className={'badge ' + (u.blocked ? 'expired' : 'active')}>
                      {u.blocked ? 'Blocked' : 'Active'}
                    </span>
                  </td>
                  <td>
                    <div className="card-actions">
                      <button className="secondary" onClick={() => handleBlock(u.id)}>
                        {u.blocked ? 'Unblock' : 'Block'}
                      </button>
                      <button className="danger" onClick={() => handleDelete(u.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}