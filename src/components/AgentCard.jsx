export default function AgentCard({ agent }) {
  const attainment = Math.round((agent.dealsClosed / agent.quota) * 100)
  const onTarget = agent.dealsClosed >= agent.quota

  return (
    <div className="agent-card">
      <span className="avatar" style={{ background: agent.color }}>
        {agent.avatar}
      </span>
      <h3>{agent.name}</h3>
      <div className="role">{agent.role}</div>

      <div className="metric-row">
        <span>Deals closed</span>
        <span>{agent.dealsClosed}</span>
      </div>
      <div className="metric-row">
        <span>Revenue</span>
        <span>${agent.revenue.toLocaleString()}</span>
      </div>
      <div className="metric-row">
        <span>Win rate</span>
        <span>{agent.winRate}%</span>
      </div>
      <div className="metric-row">
        <span>Avg deal size</span>
        <span>${agent.avgDealSize.toLocaleString()}</span>
      </div>

      <div className="metric-row highlight">
        <span>Quota</span>
        <span>
          {agent.dealsClosed}/{agent.quota} ({attainment}%)
        </span>
      </div>
      <div className="progress-track" style={{ margin: '8px 0 10px' }}>
        <div
          className="progress-fill"
          style={{ width: `${Math.min(attainment, 100)}%`, background: agent.color }}
        />
      </div>
      <span className={`badge ${onTarget ? 'on-target' : 'off-target'}`}>
        {onTarget ? 'On target' : 'Off target'}
      </span>
    </div>
  )
}
