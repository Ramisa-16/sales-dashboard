export default function KpiCard({ label, value, delta, up }) {
  return (
    <div className="kpi-card">
      <div className="label">{label}</div>
      <div className="value">{value}</div>
      <div className={`delta ${up ? 'up' : 'down'}`}>{delta}</div>
    </div>
  )
}
