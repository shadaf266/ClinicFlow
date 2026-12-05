
import { useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import InvoiceTemplate from "../invoice/InvoiceTemplate";
import invoiceCss from "../invoice/invoice.css?inline";

import "./billing-components.css";

const BillingDetailsModal = ({
  searchData,
  onClose,
  existingBill = null,
}) => {
  const [consultationFee, setConsultationFee] = useState("400");
  const [medicineCharges, setMedicineCharges] = useState("200");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [paymentStatus, setPaymentStatus] = useState("paid");
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  // Temporary sample data.
  // Replace with Patient and Appointment API responses later.
  const patient = {
    name: "Sample Patient",
    patientCode:
      searchData?.type === "patient"
        ? searchData.value
        : "Patient ID pending",
    dob: "Not connected",
    gender: "Not connected",
    mobile: "Not connected",
    address: "Patient address will appear here",
  };

  const appointment = {
    appointmentNo:
      searchData?.type === "appointment"
        ? searchData.value
        : "Appointment ID pending",
    doctor: "Not connected",
    date: "Not connected",
    time: "Not connected",
    status: "Not connected",
  };

  // Calculate total amount
  const totalAmount =
    Number(consultationFee || 0) +
    Number(medicineCharges || 0);

  // Currency formatter
  const formatCurrency = (amount) =>
    `₹${Number(amount).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  // Generate PDF invoice using separate React component
  const handleGenerateBill = () => {
    setError("");

    const consultation = Number(consultationFee);
    const medicine = Number(medicineCharges);

    // Validate amounts
    if (
      consultationFee === "" ||
      medicineCharges === "" ||
      !Number.isFinite(consultation) ||
      !Number.isFinite(medicine) ||
      consultation < 0 ||
      medicine < 0
    ) {
      setError("Please enter valid bill amounts.");
      return;
    }

    // Prevent duplicate invoice generation
    if (existingBill) {
      setError(
        "An existing bill was found. Duplicate bill creation is not allowed."
      );
      return;
    }

    // Open window directly from user click
    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      setError(
        "Popup blocked. Please allow popups for this website."
      );
      return;
    }

    setGenerating(true);

    // Invoice data
    const invoice = {
      invoiceNumber: `INV-${Date.now()}`,
      invoiceDate: new Date().toLocaleDateString("en-IN"),

      patient,
      appointment,

      consultationFee: consultation,
      medicineCharges: medicine,
      totalAmount: consultation + medicine,

      paymentMethod,
      paymentStatus,
    };

    try {
      // Render separate InvoiceTemplate component into HTML
      const invoiceMarkup = renderToStaticMarkup(
        <InvoiceTemplate invoice={invoice} />
      );

      // Create printable document
      printWindow.document.open();

      printWindow.document.write(`
        <!DOCTYPE html>
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
            <meta
              name="viewport"
              content="width=device-width, initial-scale=1.0"
            />

            <title>
              ClinicFlow Invoice - ${invoice.invoiceNumber}
            </title>

            <style>
              ${invoiceCss}
            </style>
          </head>

          <body>
            ${invoiceMarkup}
          </body>
        </html>
      `);

      // Print after document and styles are loaded
      printWindow.onload = () => {
        printWindow.focus();
        printWindow.print();
        setGenerating(false);
      };

      printWindow.document.close();

    } catch (err) {
      printWindow.close();
      setGenerating(false);
      setError(
        err.message || "Invoice generation failed."
      );
    }
  };

  return (
    <div
      className="billing-details-overlay"
      onClick={onClose}
    >
      <div
        className="billing-details-modal"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Header */}
        <div className="billing-details-header">
          <div>
            <h2>Patient Billing</h2>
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
                <p>Registered patient details</p>
              </div>
            </div>

            <div className="billing-info-grid">
              <div>
                <label>Patient Name</label>
                <strong>{patient.name}</strong>
              </div>

              <div>
                <label>Patient ID</label>
                <strong>{patient.patientCode}</strong>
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
            </div>

            <div className="billing-info-grid">
              <div>
                <label>Appointment ID</label>
                <strong>{appointment.appointmentNo}</strong>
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

              <div>
                <label>Appointment Status</label>
                <strong>{appointment.status}</strong>
              </div>
            </div>
          </section>

          {/* Existing Bill */}
          {existingBill ? (
            <section className="billing-detail-card">
              <div className="billing-section-heading">
                <div>
                  <h3>Existing Bill</h3>
                  <p>This appointment already has a bill</p>
                </div>

                <span className="billing-record-badge">
                  Bill Found
                </span>
              </div>

              <div className="billing-info-grid">
                <div>
                  <label>Invoice Number</label>
                  <strong>
                    {existingBill.invoiceNumber}
                  </strong>
                </div>

                <div>
                  <label>Bill Date</label>
                  <strong>
                    {existingBill.paymentDate
                      ? new Date(
                          existingBill.paymentDate
                        ).toLocaleDateString("en-IN")
                      : "Not available"}
                  </strong>
                </div>

                <div>
                  <label>Payment Status</label>
                  <strong>
                    {existingBill.paymentStatus}
                  </strong>
                </div>

                <div>
                  <label>Payment Method</label>
                  <strong>
                    {existingBill.paymentMethod}
                  </strong>
                </div>
              </div>

              <div className="billing-final-total">
                <span>Existing Bill Amount</span>
                <strong>
                  {formatCurrency(existingBill.totalAmount)}
                </strong>
              </div>

              <p className="billing-modal-hint">
                Existing invoice found. Duplicate bill
                generation is disabled.
              </p>
            </section>
          ) : (
            <>
              {/* New Bill Message */}
              <section className="billing-no-bill">
                <div className="billing-no-bill-icon">
                  +
                </div>

                <div>
                  <h3>No Existing Bill Found</h3>
                  <p>
                    Prepare a new bill using the appointment
                    charges below.
                  </p>
                </div>
              </section>

              {/* Editable Charges */}
              <section className="billing-detail-card">
                <div className="billing-section-heading">
                  <div>
                    <h3>New Bill Charges</h3>
                    <p>
                      Review and edit appointment charges
                    </p>
                  </div>

                  <span className="billing-record-badge">
                    New Bill
                  </span>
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
                  <span>Final Bill Amount</span>
                  <strong>
                    {formatCurrency(totalAmount)}
                  </strong>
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

              {/* Error Message */}
              {error && (
                <p
                  className="payment-error"
                  role="alert"
                >
                  {error}
                </p>
              )}

              {/* Actions */}
              <div className="billing-modal-actions">
                <button
                  type="button"
                  className="billing-cancel-btn"
                  onClick={onClose}
                >
                  Close
                </button>

                <button
                  type="button"
                  className="billing-generate-btn"
                  onClick={handleGenerateBill}
                  disabled={
                    generating ||
                    consultationFee === "" ||
                    medicineCharges === "" ||
                    !Number.isFinite(totalAmount) ||
                    totalAmount < 0
                  }
                >
                  {generating
                    ? "Generating..."
                    : "Generate Bill (PDF)"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BillingDetailsModal;
