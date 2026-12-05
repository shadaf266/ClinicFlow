
import "./invoice.css";

const InvoiceTemplate = ({ invoice }) => {
  const formatCurrency = (amount) =>
    `₹${Number(amount).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  return (
    <div className="invoice-page">
      <div className="invoice-document">

        {/* Invoice Header */}
        <header className="invoice-header">
          <div className="invoice-brand">
            <h1>ClinicFlow</h1>
            <p>Hospital Management System</p>
            <span>Patient Billing Department</span>
          </div>

          <div className="invoice-meta">
            <h2>INVOICE</h2>
            <p><strong>Invoice No:</strong> {invoice.invoiceNumber}</p>
            <p><strong>Date:</strong> {invoice.invoiceDate}</p>
          </div>
        </header>

        {/* Patient Details */}
        <section className="invoice-section">
          <h3>Patient Information</h3>

          <div className="invoice-details-grid">
            <div>
              <label>Patient Name</label>
              <strong>{invoice.patient.name}</strong>
            </div>

            <div>
              <label>Patient ID</label>
              <strong>{invoice.patient.patientCode}</strong>
            </div>

            <div>
              <label>Date of Birth</label>
              <strong>{invoice.patient.dob}</strong>
            </div>

            <div>
              <label>Gender</label>
              <strong>{invoice.patient.gender}</strong>
            </div>

            <div>
              <label>Mobile Number</label>
              <strong>{invoice.patient.mobile}</strong>
            </div>

            <div>
              <label>Address</label>
              <strong>{invoice.patient.address}</strong>
            </div>
          </div>
        </section>

        {/* Appointment Details */}
        <section className="invoice-section">
          <h3>Appointment Information</h3>

          <div className="invoice-details-grid">
            <div>
              <label>Appointment ID</label>
              <strong>{invoice.appointment.appointmentNo}</strong>
            </div>

            <div>
              <label>Doctor Name</label>
              <strong>{invoice.appointment.doctor}</strong>
            </div>

            <div>
              <label>Appointment Date</label>
              <strong>{invoice.appointment.date}</strong>
            </div>

            <div>
              <label>Appointment Time</label>
              <strong>{invoice.appointment.time}</strong>
            </div>
          </div>
        </section>

        {/* Charges */}
        <section className="invoice-section">
          <h3>Bill Details</h3>

          <table className="invoice-table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>Consultation Fee</td>
                <td>{formatCurrency(invoice.consultationFee)}</td>
              </tr>

              <tr>
                <td>Medicine Charges</td>
                <td>{formatCurrency(invoice.medicineCharges)}</td>
              </tr>
            </tbody>
          </table>

          <div className="invoice-grand-total">
            <span>Grand Total</span>
            <strong>{formatCurrency(invoice.totalAmount)}</strong>
          </div>
        </section>

        {/* Payment Details */}
        <section className="invoice-section">
          <h3>Payment Information</h3>

          <div className="invoice-payment-details">
            <p>
              <strong>Payment Method:</strong>{" "}
              {invoice.paymentMethod.toUpperCase()}
            </p>

            <p>
              <strong>Payment Status:</strong>{" "}
              {invoice.paymentStatus.toUpperCase()}
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="invoice-footer">
          <h3>Thank You!</h3>
          <p>Thank you for choosing ClinicFlow.</p>
          <span>
            This invoice was generated electronically.
          </span>
        </footer>

      </div>
    </div>
  );
};

export default InvoiceTemplate;
