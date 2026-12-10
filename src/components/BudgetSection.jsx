import { useBills } from '../context/BillContext.jsx'
import { useBudgets } from '../hooks/useBudgets.js'
import { spentThisMonthByCategory } from '../utils/insights.js'
import { getCategories } from '../utils/categories.js'

export default function BudgetSection() {
  const { bills } = useBills()
  const { budgets, setBudget } = useBudgets()
  const spent = spentThisMonthByCategory(bills)
  const categories = getCategories()

  return (
    <div>
      <h3 className="section-title">Monthly Budgets</h3>
      <p className="muted">This month's spending against your limits</p>

      <div className="bill-list">
        {categories.map((c) => {
          const limit = budgets[c]
          const used = spent[c] || 0
          const percent = limit ? Math.round((used / limit) * 100) : 0
          let type = 'active'
          if (percent > 100) type = 'expired'
          else if (percent >= 80) type = 'soon'

          return (
            <div className="budget-card" key={c}>
              <div className="budget-top">
                <strong>{c}</strong>
                <input
                  type="number"
                  min="0"
                  placeholder="Limit (₹)"
                  value={limit || ''}
                  onChange={(e) => setBudget(c, Number(e.target.value))}
                />
              </div>
              {limit ? (
                <>
                  <div className="bar">
                    <div
                      className={'bar-fill ' + type}
                      style={{ width: Math.min(percent, 100) + '%' }}
                    ></div>
                  </div>
                  <p className="muted">
                    ₹{used} / ₹{limit} ({percent}%)
                  </p>
                  {percent > 100 && (
                    <p className="error">Budget limit exceeded!</p>
                  )}
                </>
              ) : null}
            </div>
          )
        })}
      </div>
    </div>
  )
}