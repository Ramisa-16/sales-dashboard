import { agents, monthlyRevenue } from './data/agents'
import KpiCard from './components/KpiCard'
import RevenueChart from './components/RevenueChart'
import Leaderboard from './components/Leaderboard'
import AgentCard from './components/AgentCard'
import Navbar from './components/Navbar'

export default function App() {
  const totalRevenue = agents.reduce((sum, a) => sum + a.revenue, 0)
  const totalDeals = agents.reduce((sum, a) => sum + a.dealsClosed, 0)
  const totalQuota = agents.reduce((sum, a) => sum + a.quota, 0)
  const avgWinRate =
    Math.round(agents.reduce((sum, a) => sum + a.winRate, 0) / agents.length)
  const quotaAttainment = Math.round((totalDeals / totalQuota) * 100)

  const topAgent = agents.reduce((best, a) =>
    a.revenue > best.revenue ? a : best
  )

  return (
    <div>
      <Navbar />
      <div className="app">
        <div className="topbar">
          <div>
            <h1>Sales Dashboard</h1>
            <p>Team performance · {agents.length} sales agents · December 2025</p>
          </div>
          <span className="period">Last 30 days</span>
        </div>

        <div className="kpi-grid">
          <KpiCard label="Total Revenue" value={`$${formatNum(totalRevenue)}`} delta="+12.4%" up />
          <KpiCard label="Deals Closed" value={totalDeals} delta="+8.1%" up />
          <KpiCard label="Quota Attainment" value={`${quotaAttainment}%`} delta="+3.2%" up />
          <KpiCard label="Avg Win Rate" value={`${avgWinRate}%`} delta="-1.4%" down />
        </div>

        <div className="panels">
          <div className="panel">
            <h2>Revenue Trend</h2>
            <RevenueChart data={monthlyRevenue} />
          </div>
          <div className="panel">
            <h2>Agent Leaderboard</h2>
            <Leaderboard agents={agents} />
          </div>
        </div>

        <div className="panel" style={{ marginBottom: 0 }}>
          <h2>Team Overview · Top performer: {topAgent.name}</h2>
          <div className="card-grid">
            {agents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function formatNum(n) {
  if (n >= 1000) {
    const k = n / 1000
    return k >= 100 ? `${Math.round(k)}k` : `${k.toFixed(1)}k`
  }
  return n.toLocaleString()
}
