/**
 * KPI Card Component
 * 
 * Displays a single Key Performance Indicator in a card format.
 * Used to show metrics like visitors, orders, conversion rate, revenue, etc.
 * 
 * Props:
 * - title: The KPI title/label
 * - value: The main metric value to display
 * - subtitle: Optional descriptive text below the value
 * - icon: Optional emoji icon to display
 */

function KpiCard({ title, value, subtitle, icon }) {
  return (
    <div className="kpi-card">
      <div className="kpi-header">
        <h3 className="kpi-title">{title}</h3>
        {icon && <span className="kpi-icon">{icon}</span>}
      </div>
      <div className="kpi-value">{value}</div>
      {subtitle && <div className="kpi-subtitle">{subtitle}</div>}
    </div>
  );
}

export default KpiCard;
