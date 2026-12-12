function dateFromToday(days) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return d.getFullYear() + '-' + m + '-' + day
}

export function getSampleBills() {
  return [
    { title: 'Samsung Galaxy M34', amount: 18999, category: 'Electronics', shop: 'Croma', purchaseDate: dateFromToday(-90), warrantyExpiry: dateFromToday(275) },
    { title: 'LG Washing Machine', amount: 32500, category: 'Home', shop: 'Reliance Digital', purchaseDate: dateFromToday(-350), warrantyExpiry: dateFromToday(15) },
    { title: 'boAt Rockerz Headphones', amount: 1799, category: 'Electronics', shop: 'Amazon', purchaseDate: dateFromToday(-400), warrantyExpiry: dateFromToday(-35) },
    { title: 'Monthly Grocery', amount: 3450, category: 'Grocery', shop: 'D-Mart', purchaseDate: dateFromToday(-5), warrantyExpiry: '' },
    { title: 'Nike Running Shoes', amount: 4995, category: 'Clothing', shop: 'Nike Store', purchaseDate: dateFromToday(-20), warrantyExpiry: '' },
    { title: 'Medicines', amount: 420, category: 'Medical', shop: 'Apollo Pharmacy', purchaseDate: dateFromToday(-3), warrantyExpiry: '' },
    { title: 'Dell Inspiron Laptop', amount: 58990, category: 'Electronics', shop: 'Dell Exclusive', purchaseDate: dateFromToday(-60), warrantyExpiry: dateFromToday(1035) },
  ]
}