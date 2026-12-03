
import { useState } from "react";
import AnalyticsOverview from "../components/AnalyticsOverview";
import PaymentForm from "../components/PaymentForm";
import "./BillingDashboard.css";

const BillingDashboard = () => {
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  return (
    <div className="billing-dashboard">

      <header className="billing-header">
        <div>
          <h1>Billing & Payments</h1>
        </div>

        <button
          className="create-payment-btn"
          onClick={() => setShowPaymentModal(true)}
        >
          + Create Payment
        </button>
      </header>

      <AnalyticsOverview />

      <section className="billing-transactions">
        <h2>Recent Transactions</h2>
      </section>

      {showPaymentModal && (
        <div
          className="payment-modal-overlay"
          onClick={() => setShowPaymentModal(false)}
        >
          <div
            className="payment-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="payment-modal-header">
              <h2>Create New Payment</h2>

              <button
                className="payment-modal-close"
                onClick={() => setShowPaymentModal(false)}
                aria-label="Close payment form"
              >
                ×
              </button>
            </div>

            <PaymentForm />
          </div>
        </div>
      )}

    </div>
  );
};

export default BillingDashboard;
