import { useState } from 'react'
import { useBills } from '../context/BillContext.jsx'
import BillForm from '../components/BillForm.jsx'
import WarrantyBadge from '../components/WarrantyBadge.jsx'
import { Link } from 'react-router-dom'
import { deleteServicesForBill } from '../utils/services.js'


export default function Bills() {
  const { bills, addBill, updateBill, deleteBill } = useBills()
  const [showForm, setShowForm] = useState(false)
  const [editing, setEditing] = useState(null)
  const [search, setSearch] = useState('')

  const filtered = bills.filter((b) =>
    (b.title + ' ' + b.shop).toLowerCase().includes(search.toLowerCase())
  )

  function handleSave(data) {
    if (editing) updateBill(editing.id, data)
    else addBill(data)
    setShowForm(false)
    setEditing(null)
  }

  function handleEdit(bill) {
    setEditing(bill)
    setShowForm(true)
  }

  function handleCancel() {
    setShowForm(false)
    setEditing(null)
  }

  function handleDelete(id) {
  if (window.confirm('Delete this bill?')) {
    deleteBill(id)
    deleteServicesForBill(id)
  }
}

  return (
    <div>
      <div className="bills-header">
        <h2>My Bills</h2>
        <button onClick={() => setShowForm(true)}>+ Add Bill</button>
      </div>

      {showForm && (
        <BillForm
          key={editing ? editing.id : 'new'}
          initial={editing}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      <input
        className="search"
        placeholder="Search by title or shop..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.length === 0 ? (
        <p>No bills found.</p>
      ) : (
        <div className="bill-list">
          {filtered.map((b) => (
            <div className="bill-card" key={b.id}>
              <div>
                <h4>{b.title}</h4>
                <p>
                  ₹{b.amount} | {b.category}
                  {b.shop && ` | ${b.shop}`}
                </p>
                <p>Purchased: {b.purchaseDate}</p>
                <WarrantyBadge date={b.warrantyExpiry} />
              </div>
              <div className="card-actions">
                <Link className="btn-link" to={'/bills/' + b.id}>Details</Link>
                <button onClick={() => handleEdit(b)}>Edit</button>
                <button className="danger" onClick={() => handleDelete(b.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}