
import { useState } from "react";
import "./billing-components.css";

const BillingSearch = ({ onSearch }) => {
  const [searchValue, setSearchValue] = useState("");
  const [searchType, setSearchType] = useState("patient");

  const placeholderText =
    searchType === "patient"
      ? "Enter Patient ID (e.g. UDAY4821)"
      : "Enter Appointment ID (e.g. APT-0910)";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!searchValue.trim()) return;

    onSearch?.({
      type: searchType,
      value: searchValue.trim(),
    });
  };

  return (
    <section className="billing-search-section">
      <div className="billing-search-heading">
        <div>
          <h2>Find Patient / Appointment</h2>
          <p>
            Search using an existing Patient ID or Appointment ID
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="billing-search-form">
        <select
          value={searchType}
          onChange={(e) => setSearchType(e.target.value)}
          aria-label="Search type"
        >
          <option value="patient">Patient ID</option>
          <option value="appointment">Appointment ID</option>
        </select>

        <div className="billing-search-input">
          <span>⌕</span>

          <div className="billing-search-field">
            {!searchValue && (
              <div className="billing-placeholder-track" aria-hidden="true">
                <span>{placeholderText}</span>
              </div>
            )}

            <input
              type="text"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder=""
              aria-label={placeholderText}
            />
          </div>

          {searchValue && (
            <button
              type="button"
              onClick={() => setSearchValue("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <button type="submit" className="billing-search-btn">
          Search Record
        </button>
      </form>

      <p className="billing-search-hint">
        Patient ID remains the same across all appointments.
      </p>
    </section>
  );
};

export default BillingSearch;
