import { useState } from 'react'
import {
  getAnnouncements,
  addAnnouncement,
  deleteAnnouncement,
} from '../utils/announcements.js'

export default function AdminAnnouncements() {
  const [list, setList] = useState(getAnnouncements)
  const [text, setText] = useState('')

  function handleAdd(e) {
    e.preventDefault()
    if (!text.trim()) return
    setList(addAnnouncement(text.trim()))
    setText('')
  }

  function handleDelete(id) {
    setList(deleteAnnouncement(id))
  }

  return (
    <div>
      <h2>Announcements</h2>
      <p className="muted">This message is shown on every user's dashboard.</p>

      <form className="bill-form" onSubmit={handleAdd}>
        <textarea
          rows="3"
          placeholder="Write an announcement..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>
        <div className="form-actions">
          <button type="submit">Post</button>
        </div>
      </form>

      {list.length === 0 ? (
        <p className="muted">No announcements yet.</p>
      ) : (
        <div className="bill-list">
          {list.map((a) => (
            <div className="bill-card" key={a.id}>
              <div>
                <p>{a.text}</p>
                <p>{a.date}</p>
              </div>
              <button className="danger" onClick={() => handleDelete(a.id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}