
import { useMemo, useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import BillingSearch from "../components/BillingSearch";
import BillingDetailsModal from "../components/BillingDetailsModal";
import InvoiceTemplate from "../invoice/InvoiceTemplate";

import invoiceCss from "../invoice/invoice.css?inline";

import "./BillingDashboard.css";

const BillingDashboard = () => {
  const [activeTab, setActiveTab] = useState("invoices");
  const [invoices, setInvoices] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showBillingDetails, setShowBillingDetails] = useState(false);
  const [searchData, setSearchData] = useState(null);

  const formatCurrency = (amount) =>
    `₹${Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  // OPEN INVOICE DOCUMENT
  const openInvoiceDocument = (invoice, shouldPrint = false) => {
    const invoiceWindow = window.open("", "_blank");

    if (!invoiceWindow) {
      alert("Please allow pop-ups to view or download the invoice.");
      return;
    }

    const invoiceHTML = renderToStaticMarkup(
      <InvoiceTemplate invoice={invoice} />
    );

    invoiceWindow.document.open();

    invoiceWindow.document.write(`
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>${invoice.invoiceNumber || "Invoice"}</title>
          <style>
            ${invoiceCss}
          </style>
        </head>
        <body>
          ${invoiceHTML}
        </body>
      </html>
    `);

    invoiceWindow.document.close();

    if (shouldPrint) {
      invoiceWindow.onload = () => {
        invoiceWindow.focus();
        invoiceWindow.print();
      };
    }
  };

  // VIEW INVOICE
  const handleViewInvoice = (invoice) => {
    openInvoiceDocument(invoice, false);
  };

  // DOWNLOAD / PRINT INVOICE
  const handleDownloadInvoice = (invoice) => {
    openInvoiceDocument(invoice, true);
  };

  // REVENUE CALCULATION
  const totalRevenue = invoices
    .filter((invoice) => invoice.paymentStatus === "paid")
    .reduce(
      (sum, invoice) => sum + Number(invoice.totalAmount || 0),
      0
    );

  // PENDING PAYMENT CALCULATION
  const pendingAmount = invoices
    .filter((invoice) => invoice.paymentStatus === "pending")
    .reduce(
      (sum, invoice) => sum + Number(invoice.totalAmount || 0),
      0
    );

  // Abhi demo form mein due date nahi hai.
  const overdueAmount = 0;

  // PAID INVOICE COUNT
  const paidInvoices = invoices.filter(
    (invoice) => invoice.paymentStatus === "paid"
  ).length;

  // SEARCH AND STATUS FILTER
  const filteredInvoices = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return invoices.filter((invoice) => {
      const invoiceNumber = String(
        invoice.invoiceNumber || ""
      ).toLowerCase();

      const patientName = String(
        invoice.patient?.name || ""
      ).toLowerCase();

      const patientId = String(
        invoice.patient?.patientCode || ""
      ).toLowerCase();

      const matchesSearch =
        invoiceNumber.includes(search) ||
        patientName.includes(search) ||
        patientId.includes(search);

      const matchesStatus =
        statusFilter === "all" ||
        invoice.paymentStatus === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [invoices, searchTerm, statusFilter]);

  // BILLING SEARCH
  const handleBillingSearch = (data) => {
    setSearchData(data);
    setShowCreateModal(false);
    setShowBillingDetails(true);
  };

  // AFTER BILL CREATION
  const handleBillCreated = (newInvoice) => {
    setInvoices((previous) => [newInvoice, ...previous]);

    setShowBillingDetails(false);
    setSearchData(null);

    setActiveTab("invoices");
    setSearchTerm("");
    setStatusFilter("all");
  };

  // CLOSE CREATE MODAL
  const closeCreateModal = () => {
    setShowCreateModal(false);
  };

  // CLOSE BILLING DETAILS MODAL
  const closeBillingDetails = () => {
    setShowBillingDetails(false);
    setSearchData(null);
  };

  return (
    <main className="billing-dashboard">
      {/* HEADER */}
      <header className="billing-header">
        <div className="billing-heading">
          <span className="billing-eyebrow">
            CLINICFLOW FINANCE DEPARTMENT
          </span>

          <h1>Billing Management</h1>

          <p>
            Manage invoices, payments and billing reports.
          </p>
        </div>

        <button
          type="button"
          className="create-payment-btn"
          onClick={() => setShowCreateModal(true)}
        >
          <span className="button-plus">+</span>
          Create Invoice
        </button>
      </header>

      {/* ANALYTICS */}
      <section className="billing-analytics-section">
        <div className="billing-section-title">
          <div>
            <h2>Billing Overview</h2>
          </div>
        </div>

        <div className="billing-analytics-grid">
          <article className="billing-stat-card revenue-card">
            <div className="billing-stat-top">
              <span>Total Revenue</span>
              <span className="billing-stat-icon">₹</span>
            </div>

            <h3>{formatCurrency(totalRevenue)}</h3>

            <p>Collected from paid invoices</p>
          </article>

          <article className="billing-stat-card pending-card">
            <div className="billing-stat-top">
              <span>Pending Payments</span>
              <span className="billing-stat-icon">◷</span>
            </div>

            <h3>{formatCurrency(pendingAmount)}</h3>

            <p>Awaiting payment</p>
          </article>

          <article className="billing-stat-card overdue-card">
            <div className="billing-stat-top">
              <span>Overdue Amount</span>
              <span className="billing-stat-icon">!</span>
            </div>

            <h3>{formatCurrency(overdueAmount)}</h3>

            <p>Past due date</p>
          </article>

          <article className="billing-stat-card invoices-card">
            <div className="billing-stat-top">
              <span>Total Invoices</span>
              <span className="billing-stat-icon">▤</span>
            </div>

            <h3>{invoices.length}</h3>

            <p>{paidInvoices} paid invoices</p>
          </article>
        </div>
      </section>

      {/* TABS */}
      <nav
        className="billing-tabs"
        aria-label="Billing sections"
      >
        <button
          type="button"
          className={`billing-tab ${
            activeTab === "invoices" ? "active" : ""
          }`}
          onClick={() => setActiveTab("invoices")}
        >
          Invoices
          <span>{invoices.length}</span>
        </button>

        <button
          type="button"
          className={`billing-tab ${
            activeTab === "payments" ? "active" : ""
          }`}
          onClick={() => setActiveTab("payments")}
        >
          Payments
        </button>

        <button
          type="button"
          className={`billing-tab ${
            activeTab === "reports" ? "active" : ""
          }`}
          onClick={() => setActiveTab("reports")}
        >
          Reports
        </button>
      </nav>

      {/* INVOICES */}
      {activeTab === "invoices" && (
        <section className="billing-management-card">
          <div className="billing-management-header">
            <div>
              <h2>Invoice Management</h2>
              <p>View and manage all patient invoices.</p>
            </div>

            <div className="billing-table-filters">
              <div className="billing-table-search">
                <span>⌕</span>

                <input
                  type="search"
                  placeholder="Search invoices..."
                  value={searchTerm}
                  onChange={(event) =>
                    setSearchTerm(event.target.value)
                  }
                />
              </div>

              <select
                aria-label="Filter invoice status"
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value)
                }
              >
                <option value="all">All Status</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
            </div>
          </div>

          <div className="billing-table-wrapper">
            <table className="billing-invoice-table">
              <thead>
                <tr>
                  <th>INVOICE ID</th>
                  <th>PATIENT</th>
                  <th>AMOUNT</th>
                  <th>STATUS</th>
                  <th>INVOICE DATE</th>
                  <th>SERVICES</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {filteredInvoices.map((invoice) => (
                  <tr key={invoice.invoiceNumber}>
                    <td>
                      <strong className="invoice-id">
                        {invoice.invoiceNumber}
                      </strong>
                    </td>

                    <td>
                      <div className="invoice-patient">
                        <strong>
                          {invoice.patient?.name ||
                            "Unknown Patient"}
                        </strong>

                        <small>
                          {invoice.patient?.patientCode ||
                            "ID unavailable"}
                        </small>
                      </div>
                    </td>

                    <td>
                      <strong>
                        {formatCurrency(invoice.totalAmount)}
                      </strong>
                    </td>

                    <td>
                      <span
                        className={`invoice-status ${invoice.paymentStatus}`}
                      >
                        {invoice.paymentStatus}
                      </span>
                    </td>

                    <td>
                      {invoice.invoiceDate || "Not available"}
                    </td>

                    <td className="invoice-services">
                      Consultation, Medicine
                    </td>

                    <td>
                      <div className="invoice-actions">
                        {/* VIEW INVOICE */}
                        <button
                          type="button"
                          className="invoice-action-btn"
                          title="View Invoice"
                          aria-label="View Invoice"
                          onClick={() =>
                            handleViewInvoice(invoice)
                          }
                        >
                          <svg
                            viewBox="0 0 24 24"
                            width="17"
                            height="17"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        </button>

                        {/* DOWNLOAD INVOICE */}
                        <button
                          type="button"
                          className="invoice-action-btn"
                          title="Download Invoice PDF"
                          aria-label="Download Invoice PDF"
                          onClick={() =>
                            handleDownloadInvoice(invoice)
                          }
                        >
                          <svg
                            viewBox="0 0 24 24"
                            width="17"
                            height="17"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <path d="m7 10 5 5 5-5" />
                            <path d="M12 15V3" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {/* EMPTY STATE */}
                {filteredInvoices.length === 0 && (
                  <tr>
                    <td colSpan="7">
                      <div className="billing-empty-state">
                        <div className="billing-empty-icon">
                          ▤
                        </div>

                        <h3>
                          {invoices.length === 0
                            ? "No invoices yet"
                            : "No matching invoices"}
                        </h3>

                        <p>
                          {invoices.length === 0
                            ? "Create an invoice to see patient billing records here."
                            : "Try changing your search term or status filter."}
                        </p>

                        {invoices.length === 0 && (
                          <button
                            type="button"
                            className="empty-create-btn"
                            onClick={() =>
                              setShowCreateModal(true)
                            }
                          >
                            + Create your first invoice
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="billing-table-footer">
            Showing {filteredInvoices.length} of{" "}
            {invoices.length} invoices
          </div>
        </section>
      )}

      {/* PAYMENTS */}
      {activeTab === "payments" && (
        <section className="billing-management-card">
          <div className="billing-management-header">
            <div>
              <h2>Payment Records</h2>
              <p>
                Payment details from generated invoices.
              </p>
            </div>
          </div>

          {invoices.length === 0 ? (
            <div className="billing-empty-state">
              <div className="billing-empty-icon">₹</div>

              <h3>No payment records yet</h3>

              <p>
                Payment records will appear here after an
                invoice is generated.
              </p>
            </div>
          ) : (
            <div className="billing-table-wrapper">
              <table className="billing-invoice-table">
                <thead>
                  <tr>
                    <th>INVOICE ID</th>
                    <th>PATIENT</th>
                    <th>AMOUNT</th>
                    <th>PAYMENT METHOD</th>
                    <th>STATUS</th>
                  </tr>
                </thead>

                <tbody>
                  {invoices.map((invoice) => (
                    <tr key={invoice.invoiceNumber}>
                      <td>{invoice.invoiceNumber}</td>

                      <td>
                        {invoice.patient?.name ||
                          "Unknown Patient"}
                      </td>

                      <td>
                        {formatCurrency(invoice.totalAmount)}
                      </td>

                      <td>
                        {invoice.paymentMethod?.toUpperCase() ||
                          "N/A"}
                      </td>

                      <td>
                        <span
                          className={`invoice-status ${invoice.paymentStatus}`}
                        >
                          {invoice.paymentStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}

      {/* REPORTS */}
      {activeTab === "reports" && (
        <section className="billing-management-card billing-reports">
          <div className="billing-management-header">
            <div>
              <h2>Billing Reports</h2>
            </div>
          </div>

          <div className="billing-report-row">
            <span>Total collected revenue</span>
            <strong>{formatCurrency(totalRevenue)}</strong>
          </div>

          <div className="billing-report-row">
            <span>Pending amount</span>
            <strong>{formatCurrency(pendingAmount)}</strong>
          </div>

          <div className="billing-report-row">
            <span>Total invoices</span>
            <strong>{invoices.length}</strong>
          </div>

          <div className="billing-report-row">
            <span>Paid invoices</span>
            <strong>{paidInvoices}</strong>
          </div>
        </section>
      )}

      {/* CREATE INVOICE SEARCH MODAL */}
      {showCreateModal && (
        <div
          className="payment-modal-overlay"
          onClick={closeCreateModal}
        >
          <div
            className="payment-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="payment-modal-header">
              <div>
                <span className="billing-eyebrow">
                  NEW BILLING RECORD
                </span>

                <h2>Create Invoice</h2>
              </div>

              <button
                type="button"
                className="payment-modal-close"
                onClick={closeCreateModal}
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <BillingSearch onSearch={handleBillingSearch} />
          </div>
        </div>
      )}

      {/* PATIENT BILLING MODAL */}
      {showBillingDetails && searchData && (
        <BillingDetailsModal
          searchData={searchData}
          onClose={closeBillingDetails}
          onBillCreated={handleBillCreated}
        />
      )}
    </main>
  );
};

export default BillingDashboard;
