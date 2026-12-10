const defaults = ['Electronics', 'Grocery', 'Clothing', 'Medical', 'Home', 'Other']

export function getCategories() {
  try {
    const value = localStorage.getItem('bs_categories')
    return value ? JSON.parse(value) : defaults
  } catch {
    return defaults
  }
}

export function saveCategories(list) {
  localStorage.setItem('bs_categories', JSON.stringify(list))
}