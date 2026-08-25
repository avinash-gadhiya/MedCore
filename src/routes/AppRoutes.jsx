import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import ServicesPage from '../pages/ServicesPage';
import ServiceDetailPage from '../pages/ServiceDetailPage';
import DoctorsPage from '../pages/DoctorsPage';
import DoctorDetailPage from '../pages/DoctorDetailPage';
import BookAppointmentPage from '../pages/BookAppointmentPage';
import HealthTipsPage from '../pages/HealthTipsPage';
import HealthTipDetailPage from '../pages/HealthTipDetailPage';
import AboutUsPage from '../pages/AboutUsPage';
import ContactPage from '../pages/ContactPage';
import PatientPortalPage from '../pages/PatientPortalPage';
import NotFoundPage from '../pages/NotFoundPage';

// Scroll to top automatically on route change
export function ScrollToTop() {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

export default function AppRoutes({ onBookingSuccess }) {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:id" element={<ServiceDetailPage />} />
        <Route path="/doctors" element={<DoctorsPage />} />
        <Route path="/doctors/:id" element={<DoctorDetailPage />} />
        <Route path="/book" element={<BookAppointmentPage onBookingSuccess={onBookingSuccess} />} />
        <Route path="/tips" element={<HealthTipsPage />} />
        <Route path="/tips/:id" element={<HealthTipDetailPage />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/portal" element={<PatientPortalPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
