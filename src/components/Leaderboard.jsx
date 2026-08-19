export default function Leaderboard({ agents }) {
  const sorted = [...agents].sort((a, b) => b.revenue - a.revenue)
  return (
    <table className="leaderboard">
      <thead>
        <tr>
          <th style={{ width: 34 }}></th>
          <th>Agent</th>
          <th>Deals</th>
          <th>Revenue</th>
        </tr>
      </thead>
      <tbody>
        {sorted.map((agent, i) => (
          <tr key={agent.id}>
            <td className={`rank ${i < 3 ? 'top' : ''}`}>{i + 1}</td>
            <td>
              <div className="agent-cell">
                <span className="avatar" style={{ background: agent.color }}>
                  {agent.avatar}
                </span>
                <div>
                  <div className="agent-name">{agent.name}</div>
                  <div className="agent-role">{agent.role}</div>
                </div>
              </div>
            </td>
            <td>{agent.dealsClosed}</td>
            <td>${agent.revenue.toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
