import { jsPDF } from 'jspdf'
import { warrantyStatus } from './warranty.js'

export function downloadClaimPack(bill, services, userName) {
  const doc = new jsPDF()
  let y = 20

  function line(text, size = 11, gap = 8) {
    doc.setFontSize(size)
    doc.splitTextToSize(text, 170).forEach((part) => {
      if (y > 275) {
        doc.addPage()
        y = 20
      }
      doc.text(part, 20, y)
      y += gap
    })
  }

  line('Bill Safe - Warranty Claim Pack', 18, 12)
  line('Prepared for: ' + userName)
  line('Generated on: ' + new Date().toLocaleDateString('en-IN'), 11, 14)

  line('Product and Purchase Details', 14, 10)
  line('Product: ' + bill.title)
  line('Category: ' + bill.category)
  line('Shop: ' + (bill.shop || 'N/A'))
  line('Purchase date: ' + bill.purchaseDate)
  line('Amount paid: Rs. ' + bill.amount, 11, 14)

  line('Warranty Details', 14, 10)
  line('Warranty expiry: ' + (bill.warrantyExpiry || 'No warranty'))
  line('Status: ' + warrantyStatus(bill.warrantyExpiry).label, 11, 14)

  line('Service History', 14, 10)
  if (services.length === 0) {
    line('No service records.')
  } else {
    services.forEach((s) => {
      line(s.date + ' - ' + s.description + ' (Rs. ' + s.cost + ')')
    })
  }

  doc.save('claim-pack-' + bill.title.replace(/\s+/g, '-') + '.pdf')
}