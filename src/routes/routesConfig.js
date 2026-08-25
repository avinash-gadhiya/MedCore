import { Home, Stethoscope, Users, Calendar, BookOpen, Info, Phone, UserCheck } from 'lucide-react';

/**
 * Centralized Route Configuration for MedCore App
 */
export const ROUTES_CONFIG = [
  {
    path: '/',
    name: 'Home',
    title: 'MedCore - Expert Care for Your Family',
    navItem: true,
    icon: Home,
  },
  {
    path: '/services',
    name: 'Clinical Services',
    title: 'Clinical Services - MedCore',
    navItem: true,
    icon: Stethoscope,
  },
  {
    path: '/services/:id',
    name: 'Service Details',
    title: 'Service Details - MedCore',
    navItem: false,
  },
  {
    path: '/doctors',
    name: 'Doctors',
    title: 'Doctors & Specialists - MedCore',
    navItem: true,
    icon: Users,
  },
  {
    path: '/doctors/:id',
    name: 'Doctor Profile',
    title: 'Doctor Profile - MedCore',
    navItem: false,
  },
  {
    path: '/book',
    name: 'Book Appointment',
    title: 'Book an Appointment - MedCore',
    navItem: true,
    icon: Calendar,
  },
  {
    path: '/tips',
    name: 'Health Tips',
    title: 'Health Tips & Insights - MedCore',
    navItem: true,
    icon: BookOpen,
  },
  {
    path: '/tips/:id',
    name: 'Article Reader',
    title: 'Clinical Article - MedCore',
    navItem: false,
  },
  {
    path: '/about',
    name: 'About Us',
    title: 'About MedCore Clinical Practice',
    navItem: true,
    icon: Info,
  },
  {
    path: '/contact',
    name: 'Contact & Hours',
    title: 'Contact MedCore & Clinic Hours',
    navItem: true,
    icon: Phone,
  },
  {
    path: '/portal',
    name: 'Patient Portal',
    title: 'Patient Portal & Lab Records - MedCore',
    navItem: false,
    icon: UserCheck,
  }
];

export const NAV_LINKS = ROUTES_CONFIG.filter(r => r.navItem);
