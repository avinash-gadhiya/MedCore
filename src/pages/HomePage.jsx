import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Stethoscope, 
  MonitorCheck, 
  ShieldCheck, 
  ArrowRight, 
  Calendar, 
  Clock, 
  Award, 
  Users, 
  Activity, 
  CheckCircle2, 
  Star, 
  MapPin, 
  ChevronRight, 
  Phone 
} from 'lucide-react';
import { STITCH_IMAGES, WHY_CHOOSE_US, HEALTH_TIPS, DOCTOR_SARAH, CLINIC_INFO } from '../data/medcoreData';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-full pb-16 md:pb-0">
      {/* Hero Section */}
      <section className="w-full flex flex-col md:flex-row border-b border-outline-variant">
        {/* Left Col: Text */}
        <div className="w-full md:w-1/2 flex flex-col justify-center p-5 sm:p-10 md:p-14 lg:p-20 bg-background order-2 md:order-1">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 py-1 bg-surface-container text-primary font-semibold text-[10px] sm:text-xs mb-4 sm:mb-6 w-fit border-l-2 border-primary">
            <Activity className="w-3.5 h-3.5" />
            <span>CLINICAL EXCELLENCE & PREVENTATIVE CARE</span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-headline font-semibold text-on-surface leading-tight mb-4 sm:mb-6">
            Expert Care for Your Family
          </h1>

          <p className="text-xs sm:text-base text-on-surface-variant font-body mb-6 sm:mb-8 max-w-lg leading-relaxed">
            Comprehensive, compassionate, and cutting-edge medical care designed around your life. Experience healthcare with clarity, empathy, and precision diagnostics.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <Link 
              to="/book"
              className="h-11 sm:h-12 px-6 sm:px-8 bg-primary text-on-primary font-body text-xs sm:text-sm font-semibold hover:bg-on-primary-fixed-variant transition-all flex items-center justify-center gap-2 rounded-none shadow-sm active:scale-98"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link 
              to="/services"
              className="h-11 sm:h-12 px-5 sm:px-6 border border-outline-variant bg-surface-container hover:bg-surface-container-high text-on-surface font-body text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center rounded-none"
            >
              Explore Clinical Services
            </Link>
          </div>

          {/* Trust Metrics */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-6 sm:pt-8 mt-6 sm:mt-8 border-t border-outline-variant text-left">
            <div>
              <p className="text-lg sm:text-2xl font-bold font-headline text-primary">25,000+</p>
              <p className="text-[10px] sm:text-[11px] text-on-surface-variant uppercase tracking-wider">Patients</p>
            </div>
            <div>
              <p className="text-lg sm:text-2xl font-bold font-headline text-primary">4.9 ★</p>
              <p className="text-[10px] sm:text-[11px] text-on-surface-variant uppercase tracking-wider">Rating</p>
            </div>
            <div>
              <p className="text-lg sm:text-2xl font-bold font-headline text-primary">100%</p>
              <p className="text-[10px] sm:text-[11px] text-on-surface-variant uppercase tracking-wider">Certified</p>
            </div>
          </div>
        </div>

        {/* Right Col: Hero Room Image from Stitch */}
        <div className="w-full md:w-1/2 h-56 sm:h-80 md:h-auto md:min-h-[500px] bg-surface-container border-b md:border-b-0 md:border-l border-outline-variant relative overflow-hidden group order-1 md:order-2">
          <img 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            alt="Modern MedCore consultation room" 
            src={STITCH_IMAGES.heroRoom} 
          />
          <div className="absolute bottom-3 left-3 sm:bottom-6 sm:left-6 bg-background/95 backdrop-blur-md p-3 sm:p-4 border border-outline-variant shadow-lg max-w-[260px] sm:max-w-xs">
            <div className="flex items-center gap-1.5 sm:gap-2 text-primary font-semibold text-[11px] sm:text-xs mb-0.5 sm:mb-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-tertiary" />
              <span>Sanitized & Ready</span>
            </div>
            <p className="text-[10px] sm:text-xs text-on-surface-variant line-clamp-2">
              Advanced HEPA filtration & computerized clinical diagnostics suite.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="w-full py-10 sm:py-16 px-4 sm:px-8 md:px-16 lg:px-24 bg-background border-b border-outline-variant">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 sm:mb-12">
            <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary mb-1">Core Pillars</div>
            <h2 className="text-xl sm:text-3xl font-headline font-semibold text-on-surface mb-2">Why Choose Us</h2>
            <p className="text-xs sm:text-sm text-on-surface-variant font-body max-w-xl">
              Our systematic approach to healthcare ensures you receive the highest standard of medical attention with transparent clarity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
            <div className="carbon-card bg-surface-container p-5 sm:p-8 border-t-4 border-primary flex flex-col h-full rounded-none shadow-sm">
              <div className="bg-background w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center mb-4 sm:mb-6 shadow-sm border border-outline-variant">
                <Stethoscope className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <h3 className="text-base sm:text-lg font-headline font-semibold text-on-surface mb-2 sm:mb-3">Experienced Doctors</h3>
              <p className="text-xs sm:text-sm text-on-surface-variant font-body flex-grow leading-relaxed">
                Our team of board-certified specialists brings decades of clinical excellence and a commitment to evidence-based medicine.
              </p>
              <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-outline-variant flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-primary">
                <span>15+ Years Avg. Experience</span>
              </div>
            </div>

            <div className="carbon-card bg-surface-container p-5 sm:p-8 border-t-4 border-primary flex flex-col h-full rounded-none shadow-sm">
              <div className="bg-background w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center mb-4 sm:mb-6 shadow-sm border border-outline-variant">
                <MonitorCheck className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <h3 className="text-base sm:text-lg font-headline font-semibold text-on-surface mb-2 sm:mb-3">Modern Tech</h3>
              <p className="text-xs sm:text-sm text-on-surface-variant font-body flex-grow leading-relaxed">
                We integrate the latest diagnostic technologies and data systems to provide accurate assessments and streamlined care.
              </p>
              <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-outline-variant flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-primary">
                <span>Real-Time Digital Lab Sync</span>
              </div>
            </div>

            <div className="carbon-card bg-surface-container p-5 sm:p-8 border-t-4 border-primary flex flex-col h-full rounded-none shadow-sm">
              <div className="bg-background w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center mb-4 sm:mb-6 shadow-sm border border-outline-variant">
                <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              </div>
              <h3 className="text-base sm:text-lg font-headline font-semibold text-on-surface mb-2 sm:mb-3">Patient-First</h3>
              <p className="text-xs sm:text-sm text-on-surface-variant font-body flex-grow leading-relaxed">
                Every protocol and facility is designed around patient comfort, data security, and transparent communication.
              </p>
              <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-outline-variant flex items-center gap-2 text-[11px] sm:text-xs font-semibold text-primary">
                <span>Zero Hidden Fees & Clear Copays</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Lead Doctor Highlight */}
      <section className="w-full py-10 sm:py-16 px-4 sm:px-8 md:px-16 lg:px-24 bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-7xl mx-auto">
          <div className="bg-background border border-outline-variant grid grid-cols-1 md:grid-cols-12 shadow-sm">
            <div className="md:col-span-4 bg-surface-container relative h-64 sm:h-80 md:h-auto overflow-hidden">
              <img 
                src={DOCTOR_SARAH.image} 
                alt={DOCTOR_SARAH.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 bg-primary text-on-primary text-[10px] sm:text-[11px] font-semibold px-2.5 py-1">
                Featured Physician
              </div>
            </div>

            <div className="md:col-span-8 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl sm:text-3xl font-headline font-semibold text-on-surface">
                    {DOCTOR_SARAH.name}, {DOCTOR_SARAH.degrees}
                  </h3>
                  <div className="flex items-center gap-1 text-tertiary font-semibold text-xs sm:text-sm bg-tertiary-container/30 px-2 py-0.5">
                    <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-tertiary text-tertiary" />
                    <span>{DOCTOR_SARAH.rating} ({DOCTOR_SARAH.reviewCount} Reviews)</span>
                  </div>
                </div>

                <p className="text-primary font-semibold text-xs sm:text-sm mb-3 sm:mb-4">
                  {DOCTOR_SARAH.title}
                </p>

                <p className="text-xs sm:text-sm text-on-surface-variant font-body mb-4 sm:mb-6 leading-relaxed">
                  {DOCTOR_SARAH.bioParagraph1}
                </p>

                <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6">
                  {DOCTOR_SARAH.specialties.map((spec, i) => (
                    <span key={i} className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold px-2.5 py-1 bg-surface-container text-on-surface border border-outline-variant">
                      <CheckCircle2 className="w-3 h-3 text-primary" />
                      <span>{spec.title}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 sm:pt-6 border-t border-outline-variant flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4">
                <div className="text-xs text-on-surface-variant">
                  Next Available: <strong className="text-tertiary">{DOCTOR_SARAH.nextAvailable}</strong>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
                  <Link
                    to="/doctors/dr-sarah-mitchell"
                    className="px-4 py-2 text-xs font-semibold text-primary hover:bg-surface-container transition-colors border border-outline-variant text-center"
                  >
                    View Full Profile
                  </Link>
                  <Link
                    to="/book"
                    className="px-5 py-2 bg-primary text-on-primary text-xs font-semibold hover:bg-primary-hover transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Book Consultation</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Health Tips Section */}
      <section className="w-full py-10 sm:py-16 px-4 sm:px-8 md:px-16 lg:px-24 bg-background border-b border-outline-variant">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-8 sm:mb-12">
            <div>
              <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary mb-1">Clinical Insights</div>
              <h2 className="text-xl sm:text-3xl font-headline font-semibold text-on-surface mb-1 sm:mb-2">Recent Health Tips</h2>
              <p className="text-xs sm:text-sm text-on-surface-variant font-body">Insights and preventative guidance from our medical experts.</p>
            </div>
            <Link 
              to="/tips"
              className="text-primary font-body text-xs sm:text-sm font-semibold hover:underline flex items-center gap-1 shrink-0 ml-2"
            >
              <span>View all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {HEALTH_TIPS.map((tip) => (
              <Link 
                key={tip.id}
                to={`/tips/${tip.id}`}
                className="bg-background flex flex-col sm:flex-row border border-outline-variant rounded-none overflow-hidden group hover:border-primary transition-all cursor-pointer shadow-sm hover:shadow-md"
              >
                <div className="w-full sm:w-2/5 h-44 sm:h-auto relative bg-surface-container overflow-hidden shrink-0">
                  <img 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                    alt={tip.title}
                    src={tip.image} 
                  />
                </div>
                <div className="w-full sm:w-3/5 p-4 sm:p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1.5 sm:mb-2">
                      <span className="text-[10px] sm:text-xs font-semibold text-primary uppercase tracking-wider">
                        {tip.category}
                      </span>
                      <span className="text-[10px] sm:text-[11px] text-secondary font-body">{tip.readTime}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-headline font-semibold text-on-surface mb-2 group-hover:text-primary transition-colors">
                      {tip.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant font-body line-clamp-2 mb-3 sm:mb-4 leading-relaxed">
                      {tip.summary}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2.5 sm:pt-3 border-t border-outline-variant text-[11px] sm:text-xs text-secondary font-body">
                    <span>{tip.date}</span>
                    <span className="text-primary font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Read tip <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency & Operating Hours Banner */}
      <section className="w-full py-8 sm:py-12 px-4 sm:px-8 md:px-16 lg:px-24 bg-surface-container border-b border-outline-variant">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-2 space-y-2 sm:space-y-3">
            <h3 className="text-xl sm:text-2xl font-headline font-semibold text-on-surface">
              Need Same-Day Medical Evaluation?
            </h3>
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-xl">
              MedCore accepts walk-ins and same-day priority appointments for acute conditions, preventative health checks, and routine prescriptions.
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 pt-1 sm:pt-2 text-xs font-medium text-on-surface">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                <span>Mon-Fri: 7:30 AM - 8:00 PM</span>
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-primary shrink-0" />
                <span>Cambridge Medical Parkway</span>
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-start lg:justify-end">
            <Link 
              to="/contact"
              className="h-11 sm:h-12 px-6 border border-outline-variant bg-background hover:bg-surface-container-high text-on-surface font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 rounded-none"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>Call Clinic / Hours</span>
            </Link>
            <Link 
              to="/book"
              className="h-11 sm:h-12 px-6 sm:px-8 bg-primary text-on-primary font-semibold text-xs sm:text-sm hover:bg-primary-hover transition-colors flex items-center justify-center gap-2 rounded-none shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Visit</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
