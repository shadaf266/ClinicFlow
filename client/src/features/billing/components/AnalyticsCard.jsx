
const AnalyticsCard = ({ title, amount, subtitle, icon }) => {
  return (
    <div className="analytics-card">
      <div className="analytics-card-header">
        <span>{title}</span>
        <span className="analytics-icon">{icon}</span>
      </div>

      <h2>{amount}</h2>

      <p>{subtitle}</p>
    </div>
  );
};

export default AnalyticsCard;
