import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Layout from './components/Layout';
import Login from './pages/auth/Login';
import Dashboard from './pages/Dashboard';
import NotFound from './pages/NotFound';
import CustomerDueDiligence from './pages/cdd-kyc/CustomerDueDiligence';
import TransactionMonitoring from './pages/transaction-monitoring/TransactionMonitoring';
import WireTransferMonitoring from './pages/wire-transfer/WireTransferMonitoring';
import TradeBasedML from './pages/tbml/TradeBasedML';
import NetworkAnalysis from './pages/network-analysis/NetworkAnalysis';
import AlertsCaseManagement from './pages/alerts-cases/AlertsCaseManagement';
import STRReporting from './pages/str-reporting/STRReporting';
import RiskAssessment from './pages/risk-assessment/RiskAssessment';
import WatchlistManagement from './pages/watchlist/WatchlistManagement';
import ReportingAnalytics from './pages/reporting/ReportingAnalytics';
import AuditTrail from './pages/audit-trail/AuditTrail';
import UsersRoles from './pages/users-roles/UsersRoles';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }
  
  return children;
};

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />

      <Route path="/dashboard" element={<ProtectedRoute>
          <Layout />
        </ProtectedRoute>}>
        <Route index element={<Dashboard />} />
        <Route path="cdd-kyc" element={<CustomerDueDiligence />} />
        <Route path="transaction-monitoring" element={<TransactionMonitoring />} />
        <Route path="wire-transfer" element={<WireTransferMonitoring />} />
        <Route path="tbml" element={<TradeBasedML />} />
        <Route path="network-analysis" element={<NetworkAnalysis />} />
        <Route path="alerts-cases" element={<AlertsCaseManagement />} />
        <Route path="str-reporting" element={<STRReporting />} />
        <Route path="risk-assessment" element={<RiskAssessment />} />
        <Route path="watchlist" element={<WatchlistManagement />} />
        <Route path="reporting" element={<ReportingAnalytics />} />
        <Route path="audit-trail" element={<AuditTrail />} />
        <Route path="users-roles" element={<UsersRoles />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
