import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import ResetPasswordPage from './pages/auth/ResetPasswordPage';
import VerifyEmailPage from './pages/auth/VerifyEmailPage';
import SysconfigLayout from './layouts/SysconfigLayout';

// Dashboard
import AdminDashboard from './pages/Dashboard/AdminDashboard';

// Blueprint Module
import Organizations from './pages/Blueprint/Organizations';
import Facilities from './pages/Blueprint/Facilities';
import Departments from './pages/Blueprint/Departments';
import Specialties from './pages/Blueprint/Specialties';
import ServiceZones from './pages/Blueprint/ServiceZones';

// Users & Roles Module
import Users from './pages/Users/Users';
import Roles from './pages/Users/Roles';
import RolePermissions from './pages/Users/RolePermissions';

// Visit Settings Module
import VisitTypes from './pages/Visits/VisitTypes';
import ChecklistTemplates from './pages/Visits/ChecklistTemplates';
import CareplanTaskMapping from './pages/Visits/CareplanTaskMapping';
import EscalationRules from './pages/Visits/EscalationRules';

// Clinical Module
import VitalsConfig from './pages/Clinical/VitalsConfig';

// EVV Module
import EvvSettings from './pages/EVV/EvvSettings';

// Notifications Module
import NotificationTemplates from './pages/Notifications/NotificationTemplates';
import AlertThresholds from './pages/Notifications/AlertThresholds';

// Audit Module
import AuditLogs from './pages/Audit/AuditLogs';

// Masters Module
import MasterDataManager from './pages/Masters/MasterDataManager';

function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/verify" element={<VerifyEmailPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />

      {/* Protected Routes with Sidebar Layout */}
      <Route path="/sysadmin" element={<SysconfigLayout />}>
        <Route index element={<AdminDashboard />} />
      </Route>

      <Route path="/sysconfig" element={<SysconfigLayout />}>
        {/* Blueprint Routes */}
        <Route path="blueprint/organizations" element={<Organizations />} />
        <Route path="blueprint/facilities" element={<Facilities />} />
        <Route path="blueprint/departments" element={<Departments />} />
        <Route path="blueprint/specialties" element={<Specialties />} />
        <Route path="blueprint/service-zones" element={<ServiceZones />} />

        {/* Users & Roles Routes */}
        <Route path="users" element={<Users />} />
        <Route path="roles" element={<Roles />} />
        <Route path="role-permissions" element={<RolePermissions />} />

        {/* Visit Settings Routes */}
        <Route path="visits/types" element={<VisitTypes />} />
        <Route path="visits/checklists" element={<ChecklistTemplates />} />
        <Route path="careplan/mapping" element={<CareplanTaskMapping />} />
        <Route path="escalation-rules" element={<EscalationRules />} />

        {/* Clinical Routes */}
        <Route path="vitals" element={<VitalsConfig />} />

        {/* EVV Routes */}
        <Route path="evv" element={<EvvSettings />} />

        {/* Notifications Routes */}
        <Route path="notifications/templates" element={<NotificationTemplates />} />
        <Route path="notifications/thresholds" element={<AlertThresholds />} />

        {/* Audit Routes */}
        <Route path="audit/logs" element={<AuditLogs />} />

        {/* Masters Routes */}
        <Route path="masters" element={<MasterDataManager />} />
      </Route>

      {/* Legacy dashboard route */}
      <Route path="/dashboard" element={<Navigate to="/sysadmin" replace />} />
    </Routes>
  );
}

export default App;