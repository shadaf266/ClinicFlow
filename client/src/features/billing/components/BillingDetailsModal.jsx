
import { useState } from "react";
import "./billing-components.css";

const BillingDetailsModal = ({ searchData, onClose }) => {
  // Temporary sample data - API integration pending
  const [patient] = useState({
    name: "Uday Singh",
    patientCode: "UDAY4821",
    dob: "12 January 2002",
    gender: "Male",
    mobile: "9876543210",
    address: "New Delhi, India",
  });

  const [appointment] = useState({
    appointmentNo: "APT-0910",
    doctor: "Dr. Sharma",
    date: "04 December 2026",
    time: "10:30 AM",
    status: "Completed",
  });

  const [consultationFee, setConsultationFee] = useState("500");
  const [medicineCharges, setMedicineCharges] = useState("300");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [paymentStatus, setPaymentStatus] = useState("paid");

  const totalAmount =
    Number(consultationFee || 0) +
    Number(medicineCharges || 0);

  const formatCurrency = (amount) =>
    `₹${Number(amount).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <div className="billing-details-overlay" onClick={onClose}>
      <div
        className="billing-details-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="billing-details-header">
          <div>
            <h2>Create Patient Bill</h2>
            <p>
              Search reference: {searchData?.value}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="billing-details-close"
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="billing-details-body">

          {/* Patient Information */}
          <section className="billing-detail-card">
            <div className="billing-section-heading">
              <div>
                <h3>Patient Information</h3>
                <p>Patient's registered details</p>
              </div>
              <span className="billing-record-badge">
                Patient Found
              </span>
            </div>

            <div className="billing-info-grid">
              <div>
                <label>Patient Name</label>
                <strong>{patient.name}</strong>
              </div>

              <div>
                <label>Patient ID</label>
                <strong>
                  {searchData?.type === "patient"
                    ? searchData.value
                    : patient.patientCode}
                </strong>
              </div>

              <div>
                <label>Date of Birth</label>
                <strong>{patient.dob}</strong>
              </div>

              <div>
                <label>Gender</label>
                <strong>{patient.gender}</strong>
              </div>

              <div>
                <label>Mobile Number</label>
                <strong>{patient.mobile}</strong>
              </div>

              <div className="full-width">
                <label>Address</label>
                <strong>{patient.address}</strong>
              </div>
            </div>
          </section>

          {/* Appointment Information */}
          <section className="billing-detail-card">
            <div className="billing-section-heading">
              <div>
                <h3>Appointment Information</h3>
                <p>Selected appointment details</p>
              </div>

              <span className="billing-status-completed">
                {appointment.status}
              </span>
            </div>

            <div className="billing-info-grid">
              <div>
                <label>Appointment Number</label>
                <strong>
                  {searchData?.type === "appointment"
                    ? searchData.value
                    : appointment.appointmentNo}
                </strong>
              </div>

              <div>
                <label>Doctor Name</label>
                <strong>{appointment.doctor}</strong>
              </div>

              <div>
                <label>Appointment Date</label>
                <strong>{appointment.date}</strong>
              </div>

              <div>
                <label>Appointment Time</label>
                <strong>{appointment.time}</strong>
              </div>
            </div>
          </section>

          {/* Editable Charges */}
          <section className="billing-detail-card">
            <div className="billing-section-heading">
              <div>
                <h3>Bill Charges</h3>
                <p>Review and edit existing appointment charges</p>
              </div>
            </div>

            <div className="billing-charge-field">
              <label>Consultation Fee (₹)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={consultationFee}
                onChange={(e) =>
                  setConsultationFee(e.target.value)
                }
              />
            </div>

            <div className="billing-charge-field">
              <label>Medicine Charges (₹)</label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={medicineCharges}
                onChange={(e) =>
                  setMedicineCharges(e.target.value)
                }
              />
            </div>

            <div className="billing-final-total">
              <span>Total Bill Amount</span>
              <strong>{formatCurrency(totalAmount)}</strong>
            </div>
          </section>

          {/* Payment Details */}
          <section className="billing-detail-card">
            <h3>Payment Details</h3>

            <div className="billing-payment-grid">
              <div className="billing-charge-field">
                <label>Payment Method</label>
                <select
                  value={paymentMethod}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value)
                  }
                >
                  <option value="cash">Cash</option>
                  <option value="upi">UPI</option>
                  <option value="card">Card</option>
                  <option value="online">Online</option>
                </select>
              </div>

              <div className="billing-charge-field">
                <label>Payment Status</label>
                <select
                  value={paymentStatus}
                  onChange={(e) =>
                    setPaymentStatus(e.target.value)
                  }
                >
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
            </div>
          </section>

          {/* Bill Summary */}
          <section className="billing-summary-card">
            <h3>Bill Summary</h3>

            <div>
              <span>Consultation Fee</span>
              <strong>{formatCurrency(consultationFee)}</strong>
            </div>

            <div>
              <span>Medicine Charges</span>
              <strong>{formatCurrency(medicineCharges)}</strong>
            </div>

            <div className="billing-summary-total">
              <span>Grand Total</span>
              <strong>{formatCurrency(totalAmount)}</strong>
            </div>
          </section>

          {/* Actions */}
          <div className="billing-modal-actions">
            <button
              type="button"
              className="billing-cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="button"
              className="billing-generate-btn"
              disabled
              title="Backend integration pending"
            >
              Generate Bill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BillingDetailsModal;
