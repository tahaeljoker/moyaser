import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import ErrorBoundary from './components/ui/ErrorBoundary.jsx';
import ScrollToTop from './components/ui/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import ProjectsPage from './pages/ProjectsPage.jsx';
import ProjectDetailPage from './pages/ProjectDetailPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import MaintenancePage from './pages/MaintenancePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import AdminLogin from './components/admin/AdminLogin.jsx';
import AdminDashboard from './components/admin/AdminDashboard.jsx';
import ProtectedRoute from './components/admin/ProtectedRoute.jsx';
import { fetchSiteSettings } from './services/api.js';

let siteSettingsRequest;

function getSiteSettingsRequest() {
  if (!siteSettingsRequest) siteSettingsRequest = fetchSiteSettings();
  return siteSettingsRequest;
}

export default function App() {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    let active = true;
    getSiteSettingsRequest()
      .then((res) => {
        if (active && res?.data) setSettings(res.data);
      })
      .catch((error) => console.error('[App] Failed to load site settings:', error));
    return () => { active = false; };
  }, []);

  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Public Corporate Multi-Page Application */}
            <Route path="/" element={<HomePage navigationSettings={settings} />} />
            <Route path="/projects" element={<ProjectsPage navigationSettings={settings} />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage navigationSettings={settings} />} />
            <Route path="/about" element={<AboutPage navigationSettings={settings} />} />
            <Route path="/services" element={<ServicesPage navigationSettings={settings} />} />
            <Route path="/contact" element={<ContactPage navigationSettings={settings} />} />
            <Route path="/maintenance" element={<MaintenancePage navigationSettings={settings} />} />

            {/* Admin & Sales Portal */}
            <Route path="/login" element={<Navigate to="/admin/login" replace />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />

            {/* 404 Not Found */}
            <Route path="*" element={<NotFoundPage navigationSettings={settings} />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}
