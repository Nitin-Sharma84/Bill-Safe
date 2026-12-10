function readAll() {
  try {
    const value = localStorage.getItem('bs_services')
    return value ? JSON.parse(value) : []
  } catch {
    return []
  }
}

function saveAll(list) {
  localStorage.setItem('bs_services', JSON.stringify(list))
}

export function getServices(billId) {
  return readAll()
    .filter((s) => s.billId === billId)
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function addService(data) {
  saveAll([...readAll(), { ...data, id: Date.now() }])
}

export function deleteService(id) {
  saveAll(readAll().filter((s) => s.id !== id))
}

export function deleteServicesForBill(billId) {
  saveAll(readAll().filter((s) => s.billId !== billId))
}