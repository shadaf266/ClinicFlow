import "./billing-components.css";
import { useState } from "react";

const PaymentForm = () => {
  const [formData, setFormData] = useState({
    patientId: "",
    appointmentId: "",
    consultationFee: "",
    medicineCharges: "0",
    paymentMethod: "cash",
    paymentStatus: "paid",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const totalAmount =
    Number(formData.consultationFee || 0) +
    Number(formData.medicineCharges || 0);

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Payment Form Data:", {
      ...formData,
      totalAmount,
    });
  };

  return (
    <div className="payment-form-container">
        <h3>New Payment Details</h3>
      <form onSubmit={handleSubmit}>
        <label>Patient ID</label>
        <input
          name="patientId"
          value={formData.patientId}
          onChange={handleChange}
          placeholder="Enter patient ID"
          required
        />

        <label>Appointment ID</label>
        <input
          name="appointmentId"
          value={formData.appointmentId}
          onChange={handleChange}
          placeholder="Enter appointment ID"
          required
        />

        <label>Consultation Fee (₹)</label>
        <input
          type="number"
          name="consultationFee"
          value={formData.consultationFee}
          onChange={handleChange}
          min="0"
          required
        />

        <label>Medicine Charges (₹)</label>
        <input
          type="number"
          name="medicineCharges"
          value={formData.medicineCharges}
          onChange={handleChange}
          min="0"
        />

        <div className="payment-total">
          <span>Total Amount</span>
          <strong>₹{totalAmount.toFixed(2)}</strong>
        </div>

        <label>Payment Method</label>
        <select
          name="paymentMethod"
          value={formData.paymentMethod}
          onChange={handleChange}
        >
          <option value="cash">Cash</option>
          <option value="upi">UPI</option>
          <option value="card">Card</option>
          <option value="online">Online</option>
        </select>

        <label>Payment Status</label>
        <select
          name="paymentStatus"
          value={formData.paymentStatus}
          onChange={handleChange}
        >
          <option value="paid">Paid</option>
          <option value="pending">Pending</option>
          <option value="failed">Failed</option>
        </select>

        <button type="submit">
          Save Payment
        </button>
      </form>
    </div>
  );
};

export default PaymentForm;
