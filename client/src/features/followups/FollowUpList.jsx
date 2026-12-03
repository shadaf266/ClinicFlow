import { useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../../components/layout/PageHeader";
import StatusBadge from "../../components/common/StatusBadge";
import formatDate from "../../utils/formatDate";
import "../../assets/styles/clinical.css";

const daysFromToday = (n) => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return d.toISOString();
};

// TODO (Day 5): replace with GET /api/v1/followups
const INITIAL = [
  { id: "1", patient: "Sample Patient One", date: daysFromToday(-3), reason: "BP check", status: "pending" },
  { id: "2", patient: "Sample Patient Two", date: daysFromToday(2), reason: "Review blood report", status: "pending" },
  { id: "3", patient: "Sample Patient One", date: daysFromToday(-10), reason: "Wound dressing", status: "completed" },
];

const TABS = [
  { key: "pending", label: "Pending" },
  { key: "overdue", label: "Overdue" },
  { key: "completed", label: "Completed" },
];

const todayStart = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

// "overdue" is derived: pending + date before today
const getStatus = (f) =>
  f.status === "pending" && new Date(f.date) < todayStart() ? "overdue" : f.status;

export default function FollowUpList() {
  const [followUps, setFollowUps] = useState(INITIAL);
  const [tab, setTab] = useState("pending");

  const withStatus = followUps.map((f) => ({ ...f, display: getStatus(f) }));
  const visible = withStatus.filter((f) =>
    tab === "pending" ? f.display === "pending" : f.display === tab
  );

  const markComplete = (id) =>
    setFollowUps(followUps.map((f) => (f.id === id ? { ...f, status: "completed" } : f)));

  return (
    <>
      <PageHeader
        title="Follow-ups"
        subtitle="Track patient follow-up visits"
        action={
          <Link to="/followups/new" className="btn-primary">
            + New follow-up
          </Link>
        }
      />

      <div className="tabs" role="tablist">
        {TABS.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            className={tab === t.key ? "tab tab-active" : "tab"}
            onClick={() => setTab(t.key)}
          >
            {t.label} ({withStatus.filter((f) => (t.key === "pending" ? f.display === "pending" : f.display === t.key)).length})
          </button>
        ))}
      </div>

      <div className="card table-wrap">
        {visible.length === 0 ? (
          <p className="empty-state">No {tab} follow-ups.</p>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Date</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((f) => (
                <tr key={f.id}>
                  <td>{f.patient}</td>
                  <td>{formatDate(f.date)}</td>
                  <td>{f.reason}</td>
                  <td>
                    <StatusBadge status={f.display} />
                  </td>
                  <td>
                    {f.display !== "completed" && (
                      <button
                        type="button"
                        className="btn-outline btn-sm"
                        onClick={() => markComplete(f.id)}
                      >
                        Mark complete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}