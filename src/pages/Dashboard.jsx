import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useBills } from '../context/BillContext.jsx'
import { daysLeft, warrantyStatus } from '../utils/warranty.js'
import WarrantyBadge from '../components/WarrantyBadge.jsx'
import AnnouncementBanner from '../components/AnnouncementBanner.jsx'

function percentLeft(bill) {
  const start = new Date(bill.purchaseDate + 'T00:00:00')
  const end = new Date(bill.warrantyExpiry + 'T00:00:00')
  const total = (end - start) / (1000 * 60 * 60 * 24)
  if (total <= 0) return 0
  const percent = (daysLeft(bill.warrantyExpiry) / total) * 100
  return Math.round(Math.max(0, Math.min(100, percent)))
}

export default function Dashboard() {
  const { user } = useAuth()
  const { bills } = useBills()

  const totalSpend = bills.reduce((sum, b) => sum + b.amount, 0)

  const withWarranty = bills.filter((b) => b.warrantyExpiry)
  const active = withWarranty.filter((b) => daysLeft(b.warrantyExpiry) >= 0)
  const expired = withWarranty.filter((b) => daysLeft(b.warrantyExpiry) < 0)

  const countdown = [...active]
    .sort((a, b) => daysLeft(a.warrantyExpiry) - daysLeft(b.warrantyExpiry))
    .slice(0, 5)

  const recent = [...bills]
    .sort((a, b) => b.purchaseDate.localeCompare(a.purchaseDate))
    .slice(0, 3)

  return (
    <div>
      <h2>Welcome, {user.name} 👋</h2>
      <AnnouncementBanner />

      <div className="stat-grid">
        <div className="stat-card">
          <p>Total Bills</p>
          <h3>{bills.length}</h3>
        </div>
        <div className="stat-card">
          <p>Total Spend</p>
          <h3>₹{totalSpend.toLocaleString('en-IN')}</h3>
        </div>
        <div className="stat-card">
          <p>Active Warranties</p>
          <h3>{active.length}</h3>
        </div>
        <div className="stat-card">
          <p>Expired</p>
          <h3>{expired.length}</h3>
        </div>
      </div>

      <h3 className="section-title">Warranty Countdown</h3>
      {countdown.length === 0 ? (
        <p className="muted">
          No active warranties. <Link to="/bills">Add a bill</Link>
        </p>
      ) : (
        <div className="bill-list">
          {countdown.map((b) => (
            <div className="countdown-card" key={b.id}>
              <div className="countdown-top">
                <h4>{b.title}</h4>
                <WarrantyBadge date={b.warrantyExpiry} />
              </div>
              <div className="bar">
                <div
                  className={'bar-fill ' + warrantyStatus(b.warrantyExpiry).type}
                  style={{ width: percentLeft(b) + '%' }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      )}

      <h3 className="section-title">Recent Bills</h3>
      {recent.length === 0 ? (
        <p className="muted">No bills yet.</p>
      ) : (
        <div className="bill-list">
          {recent.map((b) => (
            <div className="bill-card" key={b.id}>
              <div>
                <h4>{b.title}</h4>
                <p>{b.shop} | {b.purchaseDate}</p>
              </div>
              <strong>₹{b.amount.toLocaleString('en-IN')}</strong>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}