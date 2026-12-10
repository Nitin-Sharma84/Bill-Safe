import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from 'recharts'
import { useBills } from '../context/BillContext.jsx'
import { categoryTotals, monthlyTotals, getInsights } from '../utils/insights.js'
import BudgetSection from '../components/BudgetSection.jsx'


const COLORS = ['#5c7cfa', '#40c057', '#fd7e14', '#f06595', '#22b8cf', '#adb5bd']

export default function Insights() {
  const { bills } = useBills()

  const catData = categoryTotals(bills)
  const monthData = monthlyTotals(bills)
  const insights = getInsights(bills)

  return (
    <div>
      <h2>Insights</h2>

      {bills.length === 0 ? (
        <p className="muted">Add some bills to see insights.</p>
      ) : (
        <>
          <div className="insight-box">
            {insights.map((text, i) => (
              <p key={i}>💡 {text}</p>
            ))}
          </div>

          <div className="chart-grid">
            <div className="chart-card">
              <h4>Spend by category</h4>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie
                    data={catData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={90}
                  >
                    {catData.map((c, i) => (
                      <Cell key={c.name} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="chart-card">
              <h4>Monthly spend</h4>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={monthData}>
                  <XAxis dataKey="month" tick={{ fill: 'var(--muted)' }} />
                  <YAxis tick={{ fill: 'var(--muted)' }} />
                  <Tooltip />
                  <Bar dataKey="total" fill="#5c7cfa" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
      <BudgetSection />
    </div>
  )
}