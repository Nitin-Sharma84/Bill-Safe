import { getAnnouncements } from '../utils/announcements.js'

export default function AnnouncementBanner() {
  const list = getAnnouncements().slice(0, 3)
  if (list.length === 0) return null

  return (
    <div>
      {list.map((a) => (
        <div className="announcement" key={a.id}>
          <p>📢 {a.text}</p>
          <small>{a.date}</small>
        </div>
      ))}
    </div>
  )
}