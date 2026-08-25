import React from 'react';
import { Link } from 'react-router-dom';
import { Cross, MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';
import { CLINIC_INFO } from '../data/medcoreData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-surface-container border-t border-outline-variant text-on-surface pb-16 md:pb-0">
      {/* Top Footer with Clinic details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
        {/* Brand Col */}
        <div className="space-y-3 sm:space-y-4 sm:col-span-2 md:col-span-1">
          <Link to="/" onClick={scrollToTop} className="flex items-center gap-2 text-primary">
            <div className="bg-primary text-on-primary p-1.5 rounded-none">
              <Cross className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <span className="text-lg sm:text-xl font-headline font-semibold text-on-surface">MedCore</span>
          </Link>
          <p className="text-xs text-on-surface-variant font-body leading-relaxed max-w-sm">
            Clinical excellence, transparent medical consultations, and state-of-the-art diagnostic care tailored for families and individuals.
          </p>
          <div className="pt-1 text-xs font-semibold text-tertiary flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
            <span>Clinic Open Today &bull; Accepting Patients</span>
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-2.5 sm:space-y-3">
          <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-secondary">Clinical Care</h4>
          <ul className="space-y-1.5 sm:space-y-2 text-xs">
            <li>
              <Link to="/services/general-medicine" onClick={scrollToTop} className="hover:text-primary transition-colors underline cursor-pointer text-left block">
                General Medicine
              </Link>
            </li>
            <li>
              <Link to="/services/cardiology" onClick={scrollToTop} className="hover:text-primary transition-colors underline cursor-pointer text-left block">
                Cardiovascular Health
              </Link>
            </li>
            <li>
              <Link to="/services/pediatrics" onClick={scrollToTop} className="hover:text-primary transition-colors underline cursor-pointer text-left block">
                Pediatric Services
              </Link>
            </li>
            <li>
              <Link to="/services/laboratory-diagnostics" onClick={scrollToTop} className="hover:text-primary transition-colors underline cursor-pointer text-left block">
                Laboratory Pathology
              </Link>
            </li>
            <li>
              <Link to="/services/immunization" onClick={scrollToTop} className="hover:text-primary transition-colors underline cursor-pointer text-left block">
                Immunization Clinic
              </Link>
            </li>
          </ul>
        </div>

        {/* Navigation & Patient Access */}
        <div className="space-y-2.5 sm:space-y-3">
          <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-secondary">Patient Access</h4>
          <ul className="space-y-1.5 sm:space-y-2 text-xs">
            <li>
              <Link to="/doctors" onClick={scrollToTop} className="hover:text-primary transition-colors underline cursor-pointer text-left block">
                Doctor Directory & Bios
              </Link>
            </li>
            <li>
              <Link to="/book" onClick={scrollToTop} className="hover:text-primary transition-colors underline cursor-pointer text-left block">
                Online Booking Portal
              </Link>
            </li>
            <li>
              <Link to="/portal" onClick={scrollToTop} className="hover:text-primary transition-colors underline cursor-pointer text-left block font-semibold text-primary">
                Patient Portal & Lab Results
              </Link>
            </li>
            <li>
              <Link to="/tips" onClick={scrollToTop} className="hover:text-primary transition-colors underline cursor-pointer text-left block">
                Health Tips & Insights
              </Link>
            </li>
            <li>
              <Link to="/contact" onClick={scrollToTop} className="hover:text-primary transition-colors underline cursor-pointer text-left block">
                Clinic Operating Hours & Contact
              </Link>
            </li>
            <li>
              <Link to="/about" onClick={scrollToTop} className="hover:text-primary transition-colors underline cursor-pointer text-left block">
                About Our Heritage & Quality
              </Link>
            </li>
          </ul>
        </div>

        {/* Location & Hours */}
        <div className="space-y-2.5 sm:space-y-3 text-xs text-on-surface-variant">
          <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-secondary">Clinic Center</h4>
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
            <span>{CLINIC_INFO.address}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-primary shrink-0" />
            <a href={`tel:${CLINIC_INFO.phone}`} className="font-semibold text-on-surface hover:text-primary">{CLINIC_INFO.phone}</a>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-primary shrink-0" />
            <span className="truncate">{CLINIC_INFO.email}</span>
          </div>
          <div className="pt-1.5 border-t border-outline-variant">
            <p className="font-semibold text-on-surface text-[11px]">Emergency Care:</p>
            <p className="text-error font-semibold text-xs">{CLINIC_INFO.emergencyPhone}</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-outline-variant bg-surface-container-low py-4 sm:py-6 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4 text-center md:text-left">
          <div>
            <span className="font-body text-[11px] sm:text-xs font-normal text-on-surface-variant">
              © 2024 MedCore Clinical Systems. All rights reserved.
            </span>
          </div>
          <nav className="flex flex-wrap justify-center gap-3 sm:gap-6">
            <Link to="/services" onClick={scrollToTop} className="font-body text-[11px] sm:text-xs text-on-secondary-container hover:text-primary transition-colors underline cursor-pointer">
              Services
            </Link>
            <Link to="/doctors" onClick={scrollToTop} className="font-body text-[11px] sm:text-xs text-on-secondary-container hover:text-primary transition-colors underline cursor-pointer">
              Doctors
            </Link>
            <Link to="/contact" onClick={scrollToTop} className="font-body text-[11px] sm:text-xs text-on-secondary-container hover:text-primary transition-colors underline cursor-pointer">
              Clinic Hours
            </Link>
            <Link to="/book" onClick={scrollToTop} className="font-body text-[11px] sm:text-xs text-on-secondary-container hover:text-primary transition-colors underline cursor-pointer">
              Book Appointment
            </Link>
            <Link to="/about" onClick={scrollToTop} className="font-body text-[11px] sm:text-xs text-on-secondary-container hover:text-primary transition-colors underline cursor-pointer">
              About Practice
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
