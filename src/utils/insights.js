import { daysLeft } from './warranty.js'

function keyFromDate(d) {
  const m = String(d.getMonth() + 1).padStart(2, '0')
  return d.getFullYear() + '-' + m
}

export function currentMonthKey() {
  return keyFromDate(new Date())
}

function previousMonthKey() {
  const now = new Date()
  return keyFromDate(new Date(now.getFullYear(), now.getMonth() - 1, 1))
}

function totalsByMonth(bills) {
  const totals = {}
  bills.forEach((b) => {
    const key = b.purchaseDate.slice(0, 7)
    totals[key] = (totals[key] || 0) + b.amount
  })
  return totals
}

export function categoryTotals(bills) {
  const totals = {}
  bills.forEach((b) => {
    totals[b.category] = (totals[b.category] || 0) + b.amount
  })
  return Object.keys(totals).map((name) => ({ name, value: totals[name] }))
}

export function monthlyTotals(bills) {
  const totals = totalsByMonth(bills)
  return Object.keys(totals)
    .sort()
    .slice(-6)
    .map((key) => ({ month: key, total: totals[key] }))
}

export function spentThisMonthByCategory(bills) {
  const key = currentMonthKey()
  const result = {}
  bills.forEach((b) => {
    if (b.purchaseDate.slice(0, 7) === key) {
      result[b.category] = (result[b.category] || 0) + b.amount
    }
  })
  return result
}

export function getInsights(bills) {
  const list = []
  if (bills.length === 0) return list

  const cats = categoryTotals(bills)
  const total = cats.reduce((sum, c) => sum + c.value, 0)
  const top = [...cats].sort((a, b) => b.value - a.value)[0]
  const share = Math.round((top.value / total) * 100)
  list.push('Highest spending is on ' + top.name + ' (' + share + '% of total spend).')

  const months = totalsByMonth(bills)
  const thisMonth = months[currentMonthKey()] || 0
  const prevMonth = months[previousMonthKey()] || 0
  if (prevMonth > 0) {
    const change = Math.round(((thisMonth - prevMonth) / prevMonth) * 100)
    if (change >= 0) {
      list.push('Spending this month is ' + change + '% higher than last month.')
    } else {
      list.push('Spending this month is ' + Math.abs(change) + '% lower than last month.')
    }
  }

  const soon = bills.filter((b) => {
    if (!b.warrantyExpiry) return false
    const d = daysLeft(b.warrantyExpiry)
    return d >= 0 && d <= 30
  }).length
  if (soon > 0) {
    list.push(soon + ' warranty(ies) expiring within 30 days.')
  }

  return list
}