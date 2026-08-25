import React, { useState } from 'react';
import { BrowserRouter, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AppRoutes from './routes/AppRoutes';
import AppointmentModal from './components/AppointmentModal';

function AppContent() {
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleBookingSuccess = (bookingPayload) => {
    setConfirmedBooking(bookingPayload);
    setIsModalOpen(true);
  };

  const handleResetBooking = () => {
    setConfirmedBooking(null);
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-on-surface font-body antialiased">
      {/* Top Navbar with active route indicators */}
      <Navbar />

      {/* Main Routed Content */}
      <div className="flex-grow flex flex-col">
        <AppRoutes onBookingSuccess={handleBookingSuccess} />
      </div>

      {/* Footer */}
      <Footer />

      {/* Global Booking Confirmation Modal */}
      <AppointmentModal 
        bookingData={confirmedBooking}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onReset={handleResetBooking}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
