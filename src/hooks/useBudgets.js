import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

function readAll() {
  try {
    const value = localStorage.getItem('bs_budgets')
    return value ? JSON.parse(value) : {}
  } catch {
    return {}
  }
}

export function useBudgets() {
  const { user } = useAuth()
  const [all, setAll] = useState(readAll)
  const budgets = all[user.id] || {}

  function setBudget(category, amount) {
    const next = { ...budgets }
    if (amount > 0) next[category] = amount
    else delete next[category]
    const updated = { ...all, [user.id]: next }
    setAll(updated)
    localStorage.setItem('bs_budgets', JSON.stringify(updated))
  }

  return { budgets, setBudget }
}