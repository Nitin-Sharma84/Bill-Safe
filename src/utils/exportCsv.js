export function downloadBillsCsv(bills) {
  const header = ['Title', 'Amount', 'Category', 'Shop', 'Purchase Date', 'Warranty Expiry']
  const rows = bills.map((b) => [
    b.title,
    b.amount,
    b.category,
    b.shop,
    b.purchaseDate,
    b.warrantyExpiry,
  ])

  const csv = [header, ...rows]
    .map((row) =>
      row.map((v) => '"' + String(v ?? '').replace(/"/g, '""') + '"').join(',')
    )
    .join('\n')

  const blob = new Blob([csv], { type: 'text/csv' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'my-bills.csv'
  a.click()
  URL.revokeObjectURL(url)
}