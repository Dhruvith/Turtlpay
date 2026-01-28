import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Dashboard from './pages/Dashboard';
import PaymentsPage from './pages/PaymentsPage';
import PaymentMethodsPage from './pages/PaymentMethodsPage';
import SpendingInsightsPage from './pages/SpendingInsightsPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected Dashboard Routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/payments" element={<PaymentsPage />} />
        <Route path="/payment-methods" element={<PaymentMethodsPage />} />
        <Route path="/spending-insights" element={<SpendingInsightsPage />} />

        {/* Placeholders for links not built yet */}
        <Route path="/shop" element={<div className="p-8">Shop Page Coming Soon</div>} />
        <Route path="/settings" element={<div className="p-8">Settings Page Coming Soon</div>} />
        <Route path="/help" element={<div className="p-8">Help Page Coming Soon</div>} />
      </Routes>
    </Router>
  );
}

export default App;
