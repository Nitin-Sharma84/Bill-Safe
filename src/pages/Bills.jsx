import { useState } from 'react'
import { useBills } from '../context/BillContext.jsx'
import BillForm from '../components/BillForm.jsx'
import WarrantyBadge from '../components/WarrantyBadge.jsx'
import { Link } from 'react-router-dom'
import { deleteServicesForBill } from '../utils/services.js'
import { getSampleBills } from '../utils/sampleData.js'
import { downloadBillsCsv } from '../utils/exportCsv.js'

export default function Bills() {
  const { bills, addBill, addMany, updateBill, deleteBill } = useBills()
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
        <div className="card-actions">
          <button className="secondary" onClick={() => downloadBillsCsv(bills)}>
            Export CSV
          </button>
          <button onClick={() => { setEditing(null); setShowForm(true) }}>+ Add Bill</button>
        </div>
      </div>

      {showForm && !editing && (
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
        <div className="empty-box">
          <p>No bills found.</p>
          {bills.length === 0 && (
            <button onClick={() => addMany(getSampleBills())}>Load sample data</button>
          )}
        </div>
      ) : (
        <div className="bill-list">
          {filtered.map((b) =>
            editing && editing.id === b.id ? (
              <BillForm
                key={b.id}
                initial={editing}
                onSave={handleSave}
                onCancel={handleCancel}
              />
            ) : (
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
            )
          )}
        </div>
      )}
    </div>
  )
}