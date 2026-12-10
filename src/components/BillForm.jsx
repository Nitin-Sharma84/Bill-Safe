import { useState } from 'react'
import { getCategories } from '../utils/categories.js'


const empty = {
  title: '',
  amount: '',
  category: '',
  shop: '',
  purchaseDate: '',
  warrantyExpiry: '',
}

export default function BillForm({ initial, onSave, onCancel }) {
  const categories = getCategories()
  const [form, setForm] = useState(initial || empty)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function handleSubmit(e) {
    e.preventDefault()
    onSave({ ...form, amount: Number(form.amount) })
  }

  return (
    <form className="bill-form" onSubmit={handleSubmit}>
      <input
        name="title"
        placeholder="Bill title"
        value={form.title}
        onChange={handleChange}
        required
      />
      <input
        name="amount"
        type="number"
        min="0"
        placeholder="Amount"
        value={form.amount}
        onChange={handleChange}
        required
      />
      <select name="category" value={form.category} onChange={handleChange} required>
        <option value="">Select category</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <input
        name="shop"
        placeholder="Shop name"
        value={form.shop}
        onChange={handleChange}
      />
      <label>
        Purchase date
        <input
          name="purchaseDate"
          type="date"
          value={form.purchaseDate}
          onChange={handleChange}
          required
        />
      </label>
      <label>
        Warranty expiry (optional)
        <input
          name="warrantyExpiry"
          type="date"
          value={form.warrantyExpiry}
          onChange={handleChange}
        />
      </label>
      <div className="form-actions">
        <button type="submit">Save</button>
        <button type="button" className="secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}