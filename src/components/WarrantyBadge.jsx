import { warrantyStatus } from '../utils/warranty.js'

export default function WarrantyBadge({ date }) {
  const status = warrantyStatus(date)
  return <span className={'badge ' + status.type}>{status.label}</span>
}