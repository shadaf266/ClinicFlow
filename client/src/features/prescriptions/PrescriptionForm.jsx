import { useState } from "react";
import PageHeader from "../../components/layout/PageHeader";
import Input from "../../components/common/Input";
import "../../assets/styles/clinical.css";

// TODO (Day 5): replace with patients from the API
const PATIENTS = [
  { id: "p1", name: "Sample Patient One" },
  { id: "p2", name: "Sample Patient Two" },
];

const FREQUENCIES = [
  "Once daily",
  "Twice daily",
  "Three times daily",
  "Every 8 hours",
  "As needed",
];

const newMedicine = () => ({
  id: crypto.randomUUID(),
  name: "",
  dosage: "",
  frequency: "",
  duration: "",
  instructions: "",
});

export default function PrescriptionForm() {
  const [form, setForm] = useState({
    patientId: "",
    diagnosis: "",
    advice: "",
    notes: "",
  });
  const [medicines, setMedicines] = useState([newMedicine()]);
  const [errors, setErrors] = useState({ medicines: {} });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const updateMedicine = (id, field, value) =>
    setMedicines(medicines.map((m) => (m.id === id ? { ...m, [field]: value } : m)));

  const addMedicine = () => setMedicines([...medicines, newMedicine()]);

  const removeMedicine = (id) =>
    setMedicines(medicines.filter((m) => m.id !== id));

  const validate = () => {
    const newErrors = { medicines: {} };
    if (!form.patientId) newErrors.patientId = "Select a patient";
    if (!form.diagnosis.trim()) newErrors.diagnosis = "Diagnosis is required";

    medicines.forEach((m) => {
      const rowErrors = {};
      if (!m.name.trim()) rowErrors.name = "Required";
      if (!m.dosage.trim()) rowErrors.dosage = "Required";
      if (!m.frequency) rowErrors.frequency = "Required";
      if (Object.keys(rowErrors).length) newErrors.medicines[m.id] = rowErrors;
    });

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    const hasErrors =
      Object.keys(newErrors).length > 1 || Object.keys(newErrors.medicines).length > 0;
    if (hasErrors) return;

    // TODO (Day 5): POST to /api/v1/prescriptions
    const payload = {
      ...form,
      medicines: medicines.map(({ id, ...rest }) => rest),
    };
    console.log("Prescription data:", payload);
  };

  return (
    <>
      <PageHeader title="New Prescription" subtitle="Record diagnosis and medicines" />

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
            id="diagnosis"
            name="diagnosis"
            label="Diagnosis"
            placeholder="e.g. Viral fever"
            value={form.diagnosis}
            onChange={handleChange}
            error={errors.diagnosis}
          />
        </div>

        <h3 className="section-title">Medicines</h3>

        {medicines.map((m, index) => {
          const rowErrors = errors.medicines[m.id] || {};
          return (
            <div className="medicine-row" key={m.id}>
              <div className="medicine-row-head">
                <strong>Medicine {index + 1}</strong>
                {medicines.length > 1 && (
                  <button
                    type="button"
                    className="link-danger"
                    onClick={() => removeMedicine(m.id)}
                  >
                    Remove
                  </button>
                )}
              </div>

              <div className="medicine-grid">
                <Input
                  id={`name-${m.id}`}
                  label="Name"
                  placeholder="Paracetamol"
                  value={m.name}
                  onChange={(e) => updateMedicine(m.id, "name", e.target.value)}
                  error={rowErrors.name}
                />
                <Input
                  id={`dosage-${m.id}`}
                  label="Dosage"
                  placeholder="500 mg"
                  value={m.dosage}
                  onChange={(e) => updateMedicine(m.id, "dosage", e.target.value)}
                  error={rowErrors.dosage}
                />

                <div className="form-group">
                  <label htmlFor={`frequency-${m.id}`}>Frequency</label>
                  <select
                    id={`frequency-${m.id}`}
                    className={rowErrors.frequency ? "input input-error" : "input"}
                    value={m.frequency}
                    onChange={(e) => updateMedicine(m.id, "frequency", e.target.value)}
                  >
                    <option value="">Select</option>
                    {FREQUENCIES.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                  {rowErrors.frequency && (
                    <span className="error-text">{rowErrors.frequency}</span>
                  )}
                </div>

                <Input
                  id={`duration-${m.id}`}
                  label="Duration"
                  placeholder="5 days"
                  value={m.duration}
                  onChange={(e) => updateMedicine(m.id, "duration", e.target.value)}
                />
                <Input
                  id={`instructions-${m.id}`}
                  label="Instructions"
                  placeholder="After meals"
                  value={m.instructions}
                  onChange={(e) => updateMedicine(m.id, "instructions", e.target.value)}
                />
              </div>
            </div>
          );
        })}

        <button type="button" className="btn-outline" onClick={addMedicine}>
          + Add medicine
        </button>

        <div className="form-group" style={{ marginTop: "1.25rem" }}>
          <label htmlFor="advice">Advice</label>
          <textarea
            id="advice"
            name="advice"
            className="input"
            rows="3"
            placeholder="Rest, drink fluids..."
            value={form.advice}
            onChange={handleChange}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Save prescription
          </button>
        </div>
      </form>
    </>
  );
}