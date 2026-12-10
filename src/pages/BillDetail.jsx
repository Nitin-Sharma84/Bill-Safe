import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useBills } from '../context/BillContext.jsx'
import WarrantyBadge from '../components/WarrantyBadge.jsx'
import { getServices, addService, deleteService } from '../utils/services.js'
import { downloadClaimPack } from '../utils/claimPack.js'

export default function BillDetail() {
  const { id } = useParams()
  const { user } = useAuth()
  const { bills } = useBills()
  const bill = bills.find((b) => b.id === Number(id))

  const [services, setServices] = useState(() => getServices(Number(id)))
  const [form, setForm] = useState({ date: '', description: '', cost: '' })

  if (!bill) {
    return (
      <div>
        <p>Bill not found.</p>
        <Link to="/bills">Back to bills</Link>
      </div>
    )
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleAdd(e) {
    e.preventDefault()
    addService({
      billId: bill.id,
      date: form.date,
      description: form.description,
      cost: Number(form.cost) || 0,
    })
    setServices(getServices(bill.id))
    setForm({ date: '', description: '', cost: '' })
  }

  function handleDelete(serviceId) {
    deleteService(serviceId)
    setServices(getServices(bill.id))
  }

  const serviceTotal = services.reduce((sum, s) => sum + s.cost, 0)

  return (
    <div>
      <Link to="/bills">← Back to bills</Link>

      <div className="detail-card">
        <div className="countdown-top">
          <h2>{bill.title}</h2>
          <WarrantyBadge date={bill.warrantyExpiry} />
        </div>

        <div className="detail-grid">
          <div>
            <small>Amount</small>
            <p>₹{bill.amount.toLocaleString('en-IN')}</p>
          </div>
          <div>
            <small>Category</small>
            <p>{bill.category}</p>
          </div>
          <div>
            <small>Shop</small>
            <p>{bill.shop || 'N/A'}</p>
          </div>
          <div>
            <small>Purchase date</small>
            <p>{bill.purchaseDate}</p>
          </div>
          <div>
            <small>Warranty expiry</small>
            <p>{bill.warrantyExpiry || 'No warranty'}</p>
          </div>
        </div>

        <button onClick={() => downloadClaimPack(bill, services, user.name)}>
          Download Claim Pack (PDF)
        </button>
      </div>

      <h3 className="section-title">Service History</h3>

      <form className="service-form" onSubmit={handleAdd}>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <input
          name="description"
          placeholder="What was repaired or serviced?"
          value={form.description}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          min="0"
          name="cost"
          placeholder="Cost (₹)"
          value={form.cost}
          onChange={handleChange}
        />
        <button type="submit">Add</button>
      </form>

      {services.length === 0 ? (
        <p className="muted">No service records yet.</p>
      ) : (
        <>
          <div className="bill-list">
            {services.map((s) => (
              <div className="bill-card" key={s.id}>
                <div>
                  <h4>{s.description}</h4>
                  <p>{s.date} | ₹{s.cost}</p>
                </div>
                <button className="danger" onClick={() => handleDelete(s.id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
          <p>Total service cost: ₹{serviceTotal}</p>
        </>
      )}
    </div>
  )
}