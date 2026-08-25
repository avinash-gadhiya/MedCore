import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { 
  Stethoscope, 
  Baby, 
  HeartPulse, 
  FlaskConical, 
  Syringe, 
  Activity, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Clock, 
  ArrowRight, 
  ShieldCheck, 
  User, 
  AlertCircle 
} from 'lucide-react';
import { SERVICES, DOCTOR_SARAH, STITCH_IMAGES } from '../data/medcoreData';
import { api } from '../services/api';

export default function BookAppointmentPage({ onBookingSuccess }) {
  const location = useLocation();

  const [services, setServices] = useState(SERVICES);
  const [selectedServiceId, setSelectedServiceId] = useState(
    location.state?.preselectedServiceId || 'general-medicine'
  );

  const [selectedDoctor, setSelectedDoctor] = useState(DOCTOR_SARAH);

  useEffect(() => {
    if (location.state?.preselectedServiceId) {
      setSelectedServiceId(location.state.preselectedServiceId);
    }
  }, [location.state]);

  // Calendar Date State
  const [currentMonthIndex, setCurrentMonthIndex] = useState(9); // October
  const [currentYear, setCurrentYear] = useState(2024);
  const [selectedDay, setSelectedDay] = useState(10);

  // Time Slot State
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('10:00 AM');

  // Form State
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    insuranceProvider: '',
    reasonForVisit: ''
  });

  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const timeSlots = [
    "08:30 AM", "09:00 AM", "09:30 AM", "10:00 AM", 
    "11:00 AM", "01:30 PM", "02:30 PM", "03:00 PM", "04:30 PM"
  ];

  const currentService = services.find(s => s.id === selectedServiceId) || services[0];

  const handlePrevMonth = () => {
    if (currentMonthIndex === 0) {
      setCurrentMonthIndex(11);
      setCurrentYear(y => y - 1);
    } else {
      setCurrentMonthIndex(m => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonthIndex === 11) {
      setCurrentMonthIndex(0);
      setCurrentYear(y => y + 1);
    } else {
      setCurrentMonthIndex(m => m + 1);
    }
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
    if (formErrors[id]) {
      setFormErrors(prev => ({ ...prev, [id]: null }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.firstName.trim()) errors.firstName = "First name is required";
    if (!formData.lastName.trim()) errors.lastName = "Last name is required";
    if (!formData.email.trim() || !formData.email.includes('@')) errors.email = "Valid email address required";
    if (!formData.phone.trim()) errors.phone = "Phone number is required";
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      const firstErr = Object.keys(errors)[0];
      const el = document.getElementById(firstErr);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setSubmitting(true);
    const monthStr = monthNames[currentMonthIndex];
    const dateFormatted = `${monthStr} ${selectedDay}, ${currentYear}`;

    const bookingPayload = {
      service: currentService,
      doctor: selectedDoctor,
      dateString: dateFormatted,
      timeSlot: selectedTimeSlot,
      patient: formData
    };

    try {
      const confirmed = await api.createAppointment(bookingPayload);
      onBookingSuccess(confirmed);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const getServiceIcon = (iconName) => {
    switch (iconName) {
      case 'Stethoscope': return <Stethoscope className="w-5 h-5 sm:w-6 sm:h-6 text-on-surface mb-2 sm:mb-3" />;
      case 'Baby': return <Baby className="w-5 h-5 sm:w-6 sm:h-6 text-on-surface mb-2 sm:mb-3" />;
      case 'HeartPulse': return <HeartPulse className="w-5 h-5 sm:w-6 sm:h-6 text-on-surface mb-2 sm:mb-3" />;
      case 'FlaskConical': return <FlaskConical className="w-5 h-5 sm:w-6 sm:h-6 text-on-surface mb-2 sm:mb-3" />;
      case 'Syringe': return <Syringe className="w-5 h-5 sm:w-6 sm:h-6 text-on-surface mb-2 sm:mb-3" />;
      case 'Activity': return <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-on-surface mb-2 sm:mb-3" />;
      default: return <Stethoscope className="w-5 h-5 sm:w-6 sm:h-6 text-on-surface mb-2 sm:mb-3" />;
    }
  };

  return (
    <div className="w-full bg-background flex-grow flex flex-col selection:bg-primary-container selection:text-on-primary-container pb-24 md:pb-12">
      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 lg:py-12">
        {/* Header */}
        <div className="mb-6 sm:mb-8 border-b border-outline-variant pb-3 sm:pb-4">
          <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary mb-1">Direct Scheduling</div>
          <h1 className="text-2xl sm:text-3xl font-headline font-semibold text-on-background tracking-tight mb-1 sm:mb-2">
            Book an Appointment
          </h1>
          <p className="text-on-surface-variant font-body text-xs sm:text-sm max-w-2xl">
            Complete the steps below to schedule your visit. All fields are required unless marked optional. Immediate confirmation is provided.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left Column: Form Flow */}
          <div className="lg:col-span-8 flex flex-col gap-6 sm:gap-8">
            
            {/* Step 1: Service Selection */}
            <section className="flex flex-col gap-3 sm:gap-4">
              <div className="flex items-center gap-2 border-b border-outline-variant pb-2">
                <span className="bg-primary text-on-primary w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center rounded-full text-[11px] sm:text-xs font-semibold">
                  1
                </span>
                <h2 className="text-base sm:text-lg font-headline font-semibold text-on-background">
                  Select Service
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {services.slice(0, 6).map((service) => {
                  const isSelected = selectedServiceId === service.id;
                  return (
                    <div
                      key={service.id}
                      onClick={() => setSelectedServiceId(service.id)}
                      className={`p-3.5 sm:p-4 border rounded-none cursor-pointer transition-all relative ${
                        isSelected
                          ? 'bg-surface-container border-primary border-l-4 shadow-sm'
                          : 'bg-surface-container border-transparent border-l-4 border-l-transparent hover:border-outline hover:border-l-outline group'
                      }`}
                      role="radio"
                      aria-checked={isSelected}
                    >
                      {isSelected && (
                        <div className="absolute top-3.5 right-3.5 text-primary">
                          <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 fill-primary text-on-primary" />
                        </div>
                      )}
                      
                      <div className={isSelected ? 'text-primary' : 'text-on-surface-variant group-hover:text-on-background'}>
                        {getServiceIcon(service.iconName)}
                      </div>

                      <h3 className={`font-semibold mb-1 text-xs sm:text-sm ${isSelected ? 'text-on-background' : 'text-on-surface-variant group-hover:text-on-background'}`}>
                        {service.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-on-surface-variant line-clamp-2 leading-relaxed">
                        {service.shortDesc}
                      </p>
                      <div className="mt-2.5 pt-2 border-t border-outline-variant/60 text-[10px] sm:text-[11px] font-mono text-secondary">
                        Duration: {service.duration}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Step 2: Date & Time */}
            <section className="flex flex-col gap-3 sm:gap-4">
              <div className="flex items-center gap-2 border-b border-outline-variant pb-2">
                <span className="bg-primary text-on-primary w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center rounded-full text-[11px] sm:text-xs font-semibold">
                  2
                </span>
                <h2 className="text-base sm:text-lg font-headline font-semibold text-on-background">
                  Date &amp; Time
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
                {/* Interactive Calendar */}
                <div className="bg-surface-container p-3.5 sm:p-4 rounded-none border border-outline-variant shadow-sm">
                  <div className="flex justify-between items-center mb-3 sm:mb-4">
                    <button 
                      onClick={handlePrevMonth}
                      className="p-1 hover:bg-surface-container-high transition-colors text-on-background"
                      aria-label="Previous month"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="font-semibold text-xs sm:text-sm font-headline">
                      {monthNames[currentMonthIndex]} {currentYear}
                    </span>
                    <button 
                      onClick={handleNextMonth}
                      className="p-1 hover:bg-surface-container-high transition-colors text-on-background"
                      aria-label="Next month"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-[10px] sm:text-xs text-on-surface-variant mb-1.5 sm:mb-2 font-semibold">
                    <div>S</div><div>M</div><div>T</div><div>W</div><div>T</div><div>F</div><div>S</div>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-xs sm:text-sm">
                    <div className="p-1.5 sm:p-2 text-outline text-[11px]">29</div>
                    <div className="p-1.5 sm:p-2 text-outline text-[11px]">30</div>
                    {[...Array(28)].map((_, i) => {
                      const dayNum = i + 1;
                      const isSelected = selectedDay === dayNum;
                      const isWeekend = (dayNum + 2) % 7 === 0;

                      return (
                        <button
                          key={dayNum}
                          onClick={() => setSelectedDay(dayNum)}
                          className={`p-1.5 sm:p-2 text-xs font-medium transition-colors ${
                            isSelected
                              ? 'bg-primary text-on-primary font-semibold shadow-sm'
                              : isWeekend
                              ? 'text-secondary hover:bg-surface-container-high'
                              : 'hover:bg-surface-container-high text-on-surface'
                          }`}
                        >
                          {dayNum}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Available Time Slots */}
                <div className="flex flex-col gap-2.5 sm:gap-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm font-semibold text-on-background">
                      Available slots for {monthNames[currentMonthIndex].slice(0, 3)} {selectedDay}
                    </span>
                    <span className="text-[11px] sm:text-xs text-tertiary font-semibold flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Live Slots</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2">
                    {timeSlots.map((slot) => {
                      const isSelected = selectedTimeSlot === slot;
                      return (
                        <button
                          key={slot}
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`h-9 sm:h-10 text-xs font-semibold transition-all rounded-none border ${
                            isSelected
                              ? 'border-primary bg-primary-container text-on-primary-container font-bold shadow-sm'
                              : 'border-outline-variant bg-background text-on-background hover:border-primary hover:text-primary'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-2.5 sm:p-3 bg-surface-container-low border border-outline-variant text-[10px] sm:text-[11px] text-on-surface-variant flex items-center gap-2 mt-1 sm:mt-2">
                    <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
                    <span>Average check-in wait time under 15 mins.</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Step 3: Patient Details */}
            <section className="flex flex-col gap-3 sm:gap-4">
              <div className="flex items-center gap-2 border-b border-outline-variant pb-2">
                <span className="bg-primary text-on-primary w-5 h-5 sm:w-6 sm:h-6 flex items-center justify-center rounded-full text-[11px] sm:text-xs font-semibold">
                  3
                </span>
                <h2 className="text-base sm:text-lg font-headline font-semibold text-on-background">
                  Patient Details
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-3 sm:gap-y-4">
                <div className="flex flex-col">
                  <label className="text-[11px] sm:text-xs text-on-surface-variant mb-1 font-semibold" htmlFor="firstName">
                    First Name *
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder="e.g. Jane"
                    className={`carbon-input w-full h-10 px-3 text-xs sm:text-sm rounded-none transition-colors ${
                      formErrors.firstName ? 'border-error border-b-2' : ''
                    }`}
                  />
                  {formErrors.firstName && (
                    <span className="text-[10px] sm:text-[11px] text-error mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {formErrors.firstName}
                    </span>
                  )}
                </div>

                <div className="flex flex-col">
                  <label className="text-[11px] sm:text-xs text-on-surface-variant mb-1 font-semibold" htmlFor="lastName">
                    Last Name *
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder="e.g. Doe"
                    className={`carbon-input w-full h-10 px-3 text-xs sm:text-sm rounded-none transition-colors ${
                      formErrors.lastName ? 'border-error border-b-2' : ''
                    }`}
                  />
                  {formErrors.lastName && (
                    <span className="text-[10px] sm:text-[11px] text-error mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {formErrors.lastName}
                    </span>
                  )}
                </div>

                <div className="flex flex-col md:col-span-2">
                  <label className="text-[11px] sm:text-xs text-on-surface-variant mb-1 font-semibold" htmlFor="email">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="jane.doe@example.com"
                    className={`carbon-input w-full h-10 px-3 text-xs sm:text-sm rounded-none transition-colors ${
                      formErrors.email ? 'border-error border-b-2' : ''
                    }`}
                  />
                  {formErrors.email && (
                    <span className="text-[10px] sm:text-[11px] text-error mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {formErrors.email}
                    </span>
                  )}
                </div>

                <div className="flex flex-col md:col-span-2">
                  <label className="text-[11px] sm:text-xs text-on-surface-variant mb-1 font-semibold" htmlFor="phone">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 000-0000"
                    className={`carbon-input w-full h-10 px-3 text-xs sm:text-sm rounded-none transition-colors ${
                      formErrors.phone ? 'border-error border-b-2' : ''
                    }`}
                  />
                  {formErrors.phone && (
                    <span className="text-[10px] sm:text-[11px] text-error mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {formErrors.phone}
                    </span>
                  )}
                </div>

                <div className="flex flex-col md:col-span-2">
                  <label className="text-[11px] sm:text-xs text-on-surface-variant mb-1" htmlFor="reasonForVisit">
                    Reason for Visit / Symptoms (Optional)
                  </label>
                  <input
                    id="reasonForVisit"
                    type="text"
                    value={formData.reasonForVisit}
                    onChange={handleInputChange}
                    placeholder="e.g. Preventative checkup, routine blood work"
                    className="carbon-input w-full h-10 px-3 text-xs sm:text-sm rounded-none transition-colors"
                  />
                </div>
              </form>
            </section>
          </div>

          {/* Right Column: Summary Card */}
          <div className="lg:col-span-4 relative">
            <div className="sticky top-20 bg-surface-container p-4 sm:p-6 rounded-none border border-outline-variant shadow-md flex flex-col gap-4 sm:gap-6">
              <div>
                <h3 className="text-base sm:text-lg font-headline font-semibold text-on-background border-b border-outline-variant pb-2 mb-3 sm:mb-4">
                  Appointment Summary
                </h3>
                
                <div className="flex flex-col gap-3 sm:gap-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <div className="p-1.5 sm:p-2 bg-background border border-outline-variant shrink-0">
                      <Stethoscope className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] sm:text-xs text-on-surface-variant">Service</p>
                      <p className="font-semibold text-on-background">{currentService.title}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <div className="p-1.5 sm:p-2 bg-background border border-outline-variant shrink-0">
                      <CalendarIcon className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] sm:text-xs text-on-surface-variant">Date</p>
                      <p className="font-semibold text-on-background">
                        {monthNames[currentMonthIndex]} {selectedDay}, {currentYear}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <div className="p-1.5 sm:p-2 bg-background border border-outline-variant shrink-0">
                      <Clock className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] sm:text-xs text-on-surface-variant">Time</p>
                      <p className="font-semibold text-on-background">{selectedTimeSlot}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:gap-3">
                    <div className="p-1.5 sm:p-2 bg-background border border-outline-variant shrink-0">
                      <User className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="text-[10px] sm:text-xs text-on-surface-variant">Assigned Doctor</p>
                      <p className="font-semibold text-on-background">{selectedDoctor.name}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Atmospheric Image */}
              <div className="w-full h-24 sm:h-32 bg-surface-container-high rounded-none relative overflow-hidden group border border-outline-variant">
                <img 
                  className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300" 
                  alt="MedCore precision geometric pattern" 
                  src={STITCH_IMAGES.abstractPattern}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-2.5 sm:p-3">
                  <span className="text-white text-[10px] sm:text-[11px] font-semibold tracking-wide">
                    MedCore Care Assurance
                  </span>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-2 border-t border-outline-variant">
                <button 
                  onClick={handleSubmit}
                  disabled={submitting}
                  className="w-full h-11 sm:h-12 bg-primary text-on-primary font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 hover:bg-on-primary-fixed-variant transition-all active:scale-[0.99] rounded-none shadow-md disabled:opacity-75"
                >
                  <span>{submitting ? 'Registering Booking...' : 'Confirm Appointment'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[10px] sm:text-xs text-center text-on-surface-variant mt-2 sm:mt-3">
                  By confirming, you agree to our <Link to="/contact" className="text-primary hover:underline">Terms</Link> and <Link to="/contact" className="text-primary hover:underline">Privacy Notice</Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
