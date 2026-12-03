import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../../components/layout/PageHeader";
import Input from "../../components/common/Input";
import "../../assets/styles/clinical.css";

// TODO (Day 5): replace with patients from the API
const PATIENTS = [
  { id: "p1", name: "Sample Patient One" },
  { id: "p2", name: "Sample Patient Two" },
];

export default function FollowUpForm() {
  const navigate = useNavigate();
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    patientId: "",
    followUpDate: "",
    reason: "",
    notes: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const newErrors = {};
    if (!form.patientId) newErrors.patientId = "Select a patient";
    if (!form.followUpDate) newErrors.followUpDate = "Date is required";
    else if (form.followUpDate < today) newErrors.followUpDate = "Date cannot be in the past";
    if (!form.reason.trim()) newErrors.reason = "Reason is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // TODO (Day 5): POST to /api/v1/followups
    console.log("Follow-up data:", form);
    navigate("/followups");
  };

  return (
    <>
      <PageHeader title="New Follow-up" subtitle="Schedule the next visit" />

      <form className="card" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="patientId">Patient</label>
            <select
              id="patientId"
              name="patientId"
              className={errors.patientId ? "input input-error" : "input"}
              value={form.patientId}
              onChange={handleChange}
            >
              <option value="">Select patient</option>
              {PATIENTS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
            {errors.patientId && <span className="error-text">{errors.patientId}</span>}
          </div>

          <Input
            id="followUpDate"
            name="followUpDate"
            type="date"
            min={today}
            label="Follow-up date"
            value={form.followUpDate}
            onChange={handleChange}
            error={errors.followUpDate}
          />
        </div>

        <Input
          id="reason"
          name="reason"
          label="Reason"
          placeholder="e.g. Review blood report"
          value={form.reason}
          onChange={handleChange}
          error={errors.reason}
        />

        <div className="form-group">
          <label htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            name="notes"
            className="input"
            rows="3"
            value={form.notes}
            onChange={handleChange}
          />
        </div>

        <div className="form-actions">
          <button type="button" className="btn-outline" onClick={() => navigate("/followups")}>
            Cancel
          </button>
          <button type="submit" className="btn-primary">
            Save follow-up
          </button>
        </div>
      </form>
    </>
  );
}