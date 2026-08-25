import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { 
  Cross, 
  Menu, 
  X, 
  ArrowRight, 
  Calendar, 
  Phone, 
  Clock, 
  ShieldCheck,
  Home,
  Stethoscope,
  Users,
  BookOpen,
  Info,
  UserCheck
} from 'lucide-react';
import { CLINIC_INFO } from '../data/medcoreData';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/services', label: 'Clinical Services', icon: Stethoscope },
    { path: '/doctors', label: 'Doctors', icon: Users },
    { path: '/book', label: 'Book Appointment', icon: Calendar },
    { path: '/tips', label: 'Health Tips', icon: BookOpen },
    { path: '/about', label: 'About', icon: Info },
    { path: '/contact', label: 'Contact', icon: Phone },
  ];

  const bottomBarLinks = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/services', label: 'Services', icon: Stethoscope },
    { path: '/doctors', label: 'Doctors', icon: Users },
    { path: '/book', label: 'Book', icon: Calendar },
    { path: '/tips', label: 'Tips', icon: BookOpen },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top emergency / quick contact ticker */}
      <div className="bg-surface-container-high border-b border-outline-variant text-[11px] sm:text-xs py-1.5 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-on-surface-variant font-body">
          <div className="flex items-center gap-2 sm:gap-4 truncate">
            <span className="flex items-center gap-1 truncate">
              <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
              <span className="truncate">Open Today: 7:30 AM - 8:00 PM</span>
            </span>
            <span className="hidden md:flex items-center gap-1 text-tertiary font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>CLIA Certified Practice</span>
            </span>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <Link to="/portal" className="text-primary hover:underline font-semibold flex items-center gap-1 text-[11px]">
              <UserCheck className="w-3.5 h-3.5" />
              <span className="hidden xs:inline">Patient Portal</span>
            </Link>
            <a 
              href={`tel:${CLINIC_INFO.phone}`} 
              className="hover:text-primary transition-colors flex items-center gap-1 font-semibold text-on-surface text-[11px] sm:text-xs"
            >
              <Phone className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-primary" />
              <span>{CLINIC_INFO.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main TopAppBar Navbar */}
      <header className="flex justify-between items-center px-3 sm:px-8 h-14 w-full z-50 bg-background border-b border-outline-variant sticky top-0 shadow-sm backdrop-blur-md bg-background/95">
        {/* Brand */}
        <Link 
          to="/" 
          onClick={handleLinkClick}
          className="flex items-center gap-2 text-primary hover:opacity-90 transition-opacity cursor-pointer group select-none"
        >
          <div className="bg-primary text-on-primary p-1.5 rounded-none group-hover:bg-primary-hover transition-colors">
            <Cross className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg sm:text-xl font-headline font-semibold text-on-surface tracking-tight leading-none">
              MedCore
            </span>
            <span className="text-[9px] sm:text-[10px] tracking-wider uppercase text-secondary font-semibold">
              Clinical Systems
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={handleLinkClick}
                className={`px-3 py-2 text-xs sm:text-sm font-semibold transition-all relative rounded-none ${
                  isActive 
                    ? 'text-primary bg-primary-container/40 border-b-2 border-primary' 
                    : 'text-on-surface-variant hover:text-primary hover:bg-surface-container'
                }`}
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link 
            to="/book"
            onClick={handleLinkClick}
            className="h-8 sm:h-9 px-3 sm:px-5 bg-primary text-on-primary font-body text-xs sm:text-sm font-semibold hover:bg-on-primary-fixed-variant transition-colors flex items-center justify-center gap-1.5 sm:gap-2 rounded-none shadow-sm active:scale-95"
          >
            <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Book Now</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 hidden xs:inline" />
          </Link>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 sm:p-2 text-on-surface hover:bg-surface-container transition-colors rounded-none border border-outline-variant"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-primary" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[88px] sm:top-14 bg-background border-b border-outline-variant shadow-2xl z-40 p-4 space-y-1.5 animate-in slide-in-from-top-2 duration-200 max-h-[80vh] overflow-y-auto">
          <div className="text-xs uppercase tracking-wider font-bold text-secondary px-2 pb-1">
            Clinical Directory
          </div>
          {navLinks.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={handleLinkClick}
                className={`w-full text-left px-3.5 py-2.5 text-sm font-semibold transition-colors flex items-center justify-between rounded-none ${
                  isActive 
                    ? 'text-primary bg-primary-container border-l-4 border-primary' 
                    : 'text-on-surface hover:bg-surface-container'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-primary' : 'text-secondary'}`} />
                  <span>{item.label}</span>
                </div>
                {isActive && <ArrowRight className="w-4 h-4 text-primary" />}
              </Link>
            );
          })}
          
          <div className="pt-3 border-t border-outline-variant flex flex-col gap-2 text-xs text-on-surface-variant px-2">
            <Link
              to="/portal"
              onClick={handleLinkClick}
              className="py-2 px-3 bg-surface-container text-primary font-bold flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4" />
                <span>Patient Health Portal</span>
              </div>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <div className="flex items-center justify-between pt-1">
              <span>Direct Call:</span>
              <a href={`tel:${CLINIC_INFO.phone}`} className="font-bold text-primary">{CLINIC_INFO.phone}</a>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation Bar (Thumb-Friendly App Navigation) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-md border-t border-outline-variant shadow-[0_-2px_10px_rgba(0,0,0,0.08)] pb-safe">
        <div className="grid grid-cols-5 h-14">
          {bottomBarLinks.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={`flex flex-col items-center justify-center gap-0.5 transition-colors relative ${
                  isActive ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {isActive && (
                  <span className="absolute top-0 left-2 right-2 h-0.5 bg-primary"></span>
                )}
                <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${isActive ? 'text-primary' : 'text-secondary'}`} />
                <span className="text-[10px] leading-tight truncate px-1">
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
