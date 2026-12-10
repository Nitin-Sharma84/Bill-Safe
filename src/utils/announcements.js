function read() {
  try {
    const value = localStorage.getItem('bs_announcements')
    return value ? JSON.parse(value) : []
  } catch {
    return []
  }
}

function save(list) {
  localStorage.setItem('bs_announcements', JSON.stringify(list))
  return list
}

export function getAnnouncements() {
  return read()
}

export function addAnnouncement(text) {
  const item = {
    id: Date.now(),
    text,
    date: new Date().toLocaleDateString('en-IN'),
  }
  return save([item, ...read()])
}

export function deleteAnnouncement(id) {
  return save(read().filter((a) => a.id !== id))
}