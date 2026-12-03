import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../features/auth/Login";
import Register from "../features/auth/Register";
import Dashboard from "../features/dashboard/Dashboard";
import MainLayout from "../components/layout/MainLayout";
import PageHeader from "../components/layout/PageHeader";
import PrescriptionForm from "../features/prescriptions/PrescriptionForm";
import FollowUpList from "../features/followups/FollowUpList";
import FollowUpForm from "../features/followups/FollowUpForm";

// Temporary placeholder until each teammate adds their module page
const Placeholder = ({ title }) => <PageHeader title={title} />;

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Pages inside the main layout (to be protected later) */}
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/patients" element={<Placeholder title="Patients" />} />
        <Route path="/appointments" element={<Placeholder title="Appointments" />} />
        <Route path="/prescriptions" element={<Placeholder title="Prescriptions" />} />
        <Route path="/followups" element={<Placeholder title="Follow-ups" />} />
        <Route path="/billing" element={<Placeholder title="Billing" />} />
        <Route path="/analytics" element={<Placeholder title="Analytics" />} />
        <Route path="/prescriptions/new" element={<PrescriptionForm />} />
        <Route path="/followups" element={<FollowUpList />} />
        <Route path="/followups/new" element={<FollowUpForm />} />
      </Route>
    </Routes>
  );
}