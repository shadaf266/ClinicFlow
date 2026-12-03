import "./billing-components.css";
import AnalyticsCard from "./AnalyticsCard";

const AnalyticsOverview = () => {
  const analytics = [
    {
      title: "Total Revenue",
      amount: "₹0",
      subtitle: "Total collection",
      icon: "₹",
    },
    {
      title: "Paid Payments",
      amount: "0",
      subtitle: "Successfully paid",
      icon: "✓",
    },
    {
      title: "Pending Payments",
      amount: "₹0",
      subtitle: "Awaiting payment",
      icon: "◷",
    },
    {
      title: "Total Transactions",
      amount: "0",
      subtitle: "Recorded payments",
      icon: "↗",
    },
  ];

  return (
    <section className="analytics-overview">
      <h2>Billing Analytics</h2>

      <div className="analytics-grid">
        {analytics.map((item) => (
          <AnalyticsCard
            key={item.title}
            {...item}
          />
        ))}
      </div>
    </section>
  );
};

export default AnalyticsOverview;
