function read(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

export function saveUsers(users) {
  localStorage.setItem('bs_users', JSON.stringify(users))
}

export function getUsers() {
  const users = read('bs_users', [])
  if (!users.some((u) => u.role === 'admin')) {
    const admin = {
      id: 1,
      name: 'Admin',
      email: 'admin@billsafe.com',
      password: 'admin123',
      role: 'admin',
      blocked: false,
    }
    const updated = [admin, ...users]
    saveUsers(updated)
    return updated
  }
  return users
}

export function getAllBills() {
  return read('bs_bills', [])
}

export function toggleBlock(id) {
  const users = getUsers().map((u) =>
    u.id === id ? { ...u, blocked: !u.blocked } : u
  )
  saveUsers(users)
}

export function deleteUser(id) {
  saveUsers(getUsers().filter((u) => u.id !== id))
  const bills = getAllBills().filter((b) => b.userId !== id)
  localStorage.setItem('bs_bills', JSON.stringify(bills))
}