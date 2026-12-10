import { useState } from 'react'
import { getCategories, saveCategories } from '../utils/categories.js'

export default function AdminCategories() {
  const [list, setList] = useState(getCategories)
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  function handleAdd(e) {
    e.preventDefault()
    const clean = name.trim()
    if (!clean) return
    if (list.some((c) => c.toLowerCase() === clean.toLowerCase())) {
      setError('Category already exists')
      return
    }
    const updated = [...list, clean]
    saveCategories(updated)
    setList(updated)
    setName('')
    setError('')
  }

  function handleDelete(c) {
    if (list.length === 1) {
      setError('At least one category is required')
      return
    }
    const updated = list.filter((x) => x !== c)
    saveCategories(updated)
    setList(updated)
    setError('')
  }

  return (
    <div>
      <h2>Manage Categories</h2>
      <p className="muted">
        These categories appear in the bill form for users.
      </p>

      <form className="inline-form" onSubmit={handleAdd}>
        <input
          placeholder="New category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      {error && <p className="error">{error}</p>}

      <div className="chip-list">
        {list.map((c) => (
          <div className="chip" key={c}>
            <span>{c}</span>
            <button onClick={() => handleDelete(c)}>x</button>
          </div>
        ))}
      </div>
    </div>
  )
}