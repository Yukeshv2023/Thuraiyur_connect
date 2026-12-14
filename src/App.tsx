import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AppProvider } from './contexts/AppContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { JobsPage } from './pages/JobsPage';
import { BusinessesPage } from './pages/BusinessesPage';
import { ServicesPage } from './pages/ServicesPage';
import { EmergencyPage } from './pages/EmergencyPage';
import { TownUpdatesPage } from './pages/TownUpdatesPage';
import { ClassifiedsPage } from './pages/ClassifiedsPage';
import { DashboardPage } from './pages/DashboardPage';
import { AdminPage } from './pages/AdminPage';
import { LoginPage } from './pages/LoginPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/jobs" element={<JobsPage />} />
              <Route path="/businesses" element={<BusinessesPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/emergency" element={<EmergencyPage />} />
              <Route path="/town-updates" element={<TownUpdatesPage />} />
              <Route path="/marketplace" element={<ClassifiedsPage listingType="marketplace" />} />
              <Route path="/rentals" element={<ClassifiedsPage listingType="rental" />} />
              <Route path="/lost-found" element={<ClassifiedsPage listingType="lost-found" />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </AppProvider>
    </ErrorBoundary>
  );
}
