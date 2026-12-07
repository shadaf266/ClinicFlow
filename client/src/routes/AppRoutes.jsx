import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../features/auth/Login";
import Register from "../features/auth/Register";
import Dashboard from "../features/dashboard/Dashboard";
import PrescriptionForm from "../features/prescriptions/PrescriptionForm";
import PrescriptionList from "../features/prescriptions/PrescriptionList";
import FollowUpList from "../features/followups/FollowUpList";
import FollowUpForm from "../features/followups/FollowUpForm";
import MainLayout from "../components/layout/MainLayout";
import PageHeader from "../components/layout/PageHeader";
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

const Placeholder = ({ title }) => <PageHeader title={title} />;

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Everything below requires login */}
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/patients" element={<Placeholder title="Patients" />} />
          <Route path="/appointments" element={<Placeholder title="Appointments" />} />
          <Route path="/billing" element={<Placeholder title="Billing" />} />
          <Route path="/analytics" element={<Placeholder title="Analytics" />} />

          {/* Doctor and admin only (matches the backend) */}
          <Route element={<RoleRoute allowedRoles={["admin", "doctor"]} />}>
            <Route path="/prescriptions" element={<PrescriptionList />} />
            <Route path="/prescriptions/new" element={<PrescriptionForm />} />
            <Route path="/followups" element={<FollowUpList />} />
            <Route path="/followups/new" element={<FollowUpForm />} />
            <Route path="/followups/:id/edit" element={<FollowUpForm />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}