import React from 'react';
import { 
  CheckCircle2, 
  Calendar, 
  Clock, 
  User, 
  MapPin, 
  Download, 
  Printer, 
  X
} from 'lucide-react';
import { CLINIC_INFO } from '../data/medcoreData';

export default function AppointmentModal({ bookingData, isOpen, onClose, onReset }) {
  if (!isOpen || !bookingData) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadIcs = () => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//MedCore Clinical Systems//Appointment Booking//EN
BEGIN:VEVENT
SUMMARY:MedCore Appointment - ${bookingData.service?.title || 'Medical Consultation'}
DESCRIPTION:Appointment with ${bookingData.doctor?.name || 'Dr. Sarah Mitchell'} for ${bookingData.service?.title}. Contact: ${CLINIC_INFO.phone}
LOCATION:${CLINIC_INFO.address}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `medcore_appointment_${bookingData.referenceId}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-on-surface/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-background max-w-xl w-full border-t sm:border border-outline-variant shadow-2xl p-5 sm:p-8 relative max-h-[90vh] overflow-y-auto rounded-t-lg sm:rounded-none">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 text-on-surface-variant hover:text-on-surface p-1.5 transition-colors bg-surface-container"
          aria-label="Close confirmation dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Header */}
        <div className="flex flex-col items-center text-center space-y-2 sm:space-y-3 pb-4 sm:pb-6 border-b border-outline-variant">
          <div className="w-12 h-12 sm:w-14 sm:h-14 bg-tertiary-container text-tertiary flex items-center justify-center rounded-none shadow-sm">
            <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" />
          </div>
          <h2 className="text-xl sm:text-2xl font-headline font-semibold text-on-surface">Appointment Confirmed!</h2>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-md">
            Your appointment has been registered in the MedCore clinical scheduling system. A confirmation email has been dispatched.
          </p>
          <div className="inline-block bg-surface-container px-3 py-1 text-xs font-mono font-semibold text-primary border border-outline-variant">
            REF ID: #{bookingData.referenceId}
          </div>
        </div>

        {/* Booking Details Card */}
        <div className="py-4 sm:py-6 space-y-3 sm:space-y-4">
          <div className="bg-surface-container p-3.5 sm:p-4 border-l-4 border-primary space-y-2.5 sm:space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] sm:text-xs uppercase tracking-wider text-secondary font-semibold">Service</span>
                <h4 className="text-sm sm:text-base font-headline font-semibold text-on-surface">
                  {bookingData.service?.title || 'General Checkup'}
                </h4>
              </div>
              <span className="text-[10px] sm:text-xs bg-primary-container text-on-primary-fixed px-2 py-0.5 font-semibold">
                {bookingData.service?.duration || '30 mins'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 text-xs pt-2 border-t border-outline-variant">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary shrink-0" />
                <span className="font-semibold text-on-surface">{bookingData.dateString}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                <span className="font-semibold text-on-surface">{bookingData.timeSlot}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-secondary shrink-0" />
                <span className="truncate">Doctor: <strong className="text-on-surface">{bookingData.doctor?.name || 'Dr. Sarah Mitchell, MD'}</strong></span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-secondary shrink-0" />
                <span>Suite 402, Cambridge</span>
              </div>
            </div>
          </div>

          {/* Patient Details */}
          <div className="bg-surface-container-low p-3 sm:p-4 text-xs space-y-1.5 sm:space-y-2 border border-outline-variant">
            <div className="font-semibold text-on-surface uppercase tracking-wider text-[10px] sm:text-[11px] text-secondary">
              Patient Registration Record
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-on-surface">
              <div>
                <span className="text-secondary text-[11px] block">Patient Name:</span>
                <strong>{bookingData.patient?.firstName} {bookingData.patient?.lastName}</strong>
              </div>
              <div>
                <span className="text-secondary text-[11px] block">Email:</span>
                <strong className="truncate block">{bookingData.patient?.email}</strong>
              </div>
              <div>
                <span className="text-secondary text-[11px] block">Phone:</span>
                <strong>{bookingData.patient?.phone}</strong>
              </div>
              <div>
                <span className="text-secondary text-[11px] block">Check-in Status:</span>
                <strong className="text-tertiary">Pre-Registered</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-2 pb-safe">
          <button
            onClick={handleDownloadIcs}
            className="flex-1 h-11 bg-primary text-on-primary font-semibold text-xs flex items-center justify-center gap-2 hover:bg-primary-hover transition-colors rounded-none"
          >
            <Download className="w-4 h-4" />
            <span>Add to Calendar (.ics)</span>
          </button>
          <button
            onClick={handlePrint}
            className="h-11 px-4 border border-outline-variant bg-background text-on-surface font-semibold text-xs flex items-center justify-center gap-2 hover:bg-surface-container transition-colors rounded-none"
          >
            <Printer className="w-4 h-4" />
            <span>Print Slip</span>
          </button>
          <button
            onClick={() => {
              onReset();
              onClose();
            }}
            className="h-11 px-4 bg-surface-container text-on-surface font-semibold text-xs flex items-center justify-center hover:bg-surface-container-high transition-colors rounded-none"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
