import { createContext, useContext, useState } from 'react'
import { useAuth } from './AuthContext.jsx'

const BillContext = createContext()

function readBills() {
  try {
    const value = localStorage.getItem('bs_bills')
    return value ? JSON.parse(value) : []
  } catch {
    return []
  }
}

export function BillProvider({ children }) {
  const { user } = useAuth()
  const [allBills, setAllBills] = useState(readBills)

  function save(list) {
    setAllBills(list)
    localStorage.setItem('bs_bills', JSON.stringify(list))
  }

  const bills = user ? allBills.filter((b) => b.userId === user.id) : []

  function addBill(data) {
    save([...allBills, { ...data, id: Date.now(), userId: user.id }])
  }

  function updateBill(id, data) {
    save(allBills.map((b) => (b.id === id ? { ...b, ...data } : b)))
  }

  function deleteBill(id) {
    save(allBills.filter((b) => b.id !== id))
  }

  function addMany(list) {
  const stamp = Date.now()
  const items = list.map((b, i) => ({ ...b, id: stamp + i, userId: user.id }))
  save([...allBills, ...items])
}

  return (
    <BillContext.Provider value={{ bills, addBill, addMany, updateBill, deleteBill }}>
      {children}
    </BillContext.Provider>
  )
}

export function useBills() {
  return useContext(BillContext)
}