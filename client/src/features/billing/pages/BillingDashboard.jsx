
import { useEffect, useState } from "react";

import AnalyticsOverview from "../components/AnalyticsOverview";
import PaymentForm from "../components/PaymentForm";
import BillingSearch from "../components/BillingSearch";
import BillingDetailsModal from "../components/BillingDetailsModal";

import "./BillingDashboard.css";

const API_URL = "http://localhost:5000/api/billing/payments";

const BillingDashboard = () => {
  // Payment Modal
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Payment Records
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchError, setFetchError] = useState("");

  // Billing Details Modal
  const [showBillingDetails, setShowBillingDetails] = useState(false);
  const [searchData, setSearchData] = useState(null);

  // Fetch All Payments
  const fetchPayments = async () => {
    try {
      setLoading(true);
      setFetchError("");

      const response = await fetch(API_URL);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Payments fetch nahi ho paye"
        );
      }

      setPayments(result.data || []);
    } catch (error) {
      setFetchError(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Load Payments on Page Mount
  useEffect(() => {
    fetchPayments();
  }, []);

  // After Successful Payment
  const handlePaymentSuccess = () => {
    setShowPaymentModal(false);
    fetchPayments();
  };

  // Handle Patient / Appointment Search
  const handleBillingSearch = (data) => {
    setSearchData(data);
    setShowBillingDetails(true);
  };

  // Close Billing Details Popup
  const handleCloseBillingDetails = () => {
    setShowBillingDetails(false);
    setSearchData(null);
  };

  return (
    <div className="billing-dashboard">

      {/* Dashboard Header */}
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

      {/* Billing Analytics */}
      <AnalyticsOverview />

      {/* Patient / Appointment Search */}
      <BillingSearch onSearch={handleBillingSearch} />

      {/* Recent Transactions */}
      <section className="billing-transactions">
        <h2>Recent Transactions</h2>

        {loading && <p>Loading payments...</p>}

        {fetchError && (
          <p className="payment-error">{fetchError}</p>
        )}

        {!loading && !fetchError && payments.length === 0 && (
          <p>No transactions found.</p>
        )}

        {payments.map((payment) => (
          <div
            key={payment._id}
            className="payment-transaction"
          >
            <p>
              Invoice: {payment.invoiceNumber}
            </p>

            <p>
              Patient ID:{" "}
              {payment.patientId?._id || payment.patientId}
            </p>

            <p>
              Amount: ₹
              {Number(payment.totalAmount).toFixed(2)}
            </p>

            <p>
              Status: {payment.paymentStatus}
            </p>

            <p>
              Method: {payment.paymentMethod}
            </p>
          </div>
        ))}
      </section>

      {/* Create Payment Modal */}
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

            <PaymentForm
              onSuccess={handlePaymentSuccess}
            />
          </div>
        </div>
      )}

      {/* Billing Details Popup */}
      {showBillingDetails && searchData && (
        <BillingDetailsModal
          searchData={searchData}
          onClose={handleCloseBillingDetails}
        />
      )}

    </div>
  );
};

export default BillingDashboard;
