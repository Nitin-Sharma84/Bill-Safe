export function daysLeft(dateString) {
  if (!dateString) return null
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const end = new Date(dateString + 'T00:00:00')
  return Math.round((end - today) / (1000 * 60 * 60 * 24))
}

export function warrantyStatus(dateString) {
  const days = daysLeft(dateString)
  if (days === null) return { label: 'No warranty', type: 'none' }
  if (days < 0) return { label: 'Expired', type: 'expired' }
  if (days <= 30) return { label: days + ' days left', type: 'soon' }
  return { label: days + ' days left', type: 'active' }
}