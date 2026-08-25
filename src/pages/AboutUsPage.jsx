import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Award, 
  ShieldCheck, 
  Users, 
  Building2, 
  CheckCircle2, 
  ArrowRight, 
  Calendar, 
  Activity, 
  HeartHandshake, 
  Clock 
} from 'lucide-react';
import { STITCH_IMAGES, CLINIC_INFO } from '../data/medcoreData';

export default function AboutUsPage() {
  const milestones = [
    { year: '2010', title: 'Foundation', description: 'Established as an independent family medicine practice with 3 dedicated physicians.' },
    { year: '2016', title: 'Diagnostic Lab Expansion', description: 'Opened state-of-the-art CLIA-certified pathology and molecular testing center.' },
    { year: '2020', title: 'Digital Health Integration', description: 'Launched real-time encrypted portal and wearable telemetry synchronization.' },
    { year: '2024', title: 'Enterprise Specialty Suite', description: 'Serving over 25,000 active families with 100% board-certified multidisciplinary specialists.' }
  ];

  const values = [
    {
      title: 'Clinical Precision',
      desc: 'Evidence-based protocols and diagnostics that eliminate ambiguity in diagnosis and treatment.',
      icon: Activity
    },
    {
      title: 'Transparent Communication',
      desc: 'Direct discussions of findings, care alternatives, and clear copays with zero hidden costs.',
      icon: ShieldCheck
    },
    {
      title: 'Patient-First Ergonomics',
      desc: 'From spotless clinical spaces to < 15-minute wait times, every detail respects your time and comfort.',
      icon: HeartHandshake
    }
  ];

  return (
    <div className="w-full bg-background flex flex-col flex-grow pb-24 md:pb-12">
      <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
        {/* Header */}
        <section className="border-b border-outline-variant pb-6">
          <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary mb-1">Our Practice & Heritage</div>
          <h1 className="text-3xl sm:text-4xl font-headline font-semibold text-on-surface tracking-tight mb-2">
            About MedCore Clinical Systems
          </h1>
          <p className="text-xs sm:text-base text-on-surface-variant max-w-3xl leading-relaxed">
            MedCore is a leading multidisciplinary healthcare center committed to providing transparent, comprehensive, and compassionate medicine. Founded on the principle that patients deserve unhurried consultations and precision diagnostics.
          </p>
          <div className="h-1 w-16 bg-primary mt-4"></div>
        </section>

        {/* Story Section with Hero Room Image */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center bg-surface-container border border-outline-variant p-6 sm:p-10">
          <div className="md:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase text-primary tracking-wider">Our Mission</span>
            <h2 className="text-2xl sm:text-3xl font-headline font-semibold text-on-surface">
              Healthcare Built Around Clarity, Not Complexity
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              We started MedCore to redefine how families experience outpatient medicine. By uniting board-certified primary care doctors, specialized cardiologists, and rapid on-site laboratory pathology, we eliminate the delays and stress common in traditional healthcare networks.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-outline-variant">
              <div>
                <p className="text-2xl font-bold font-headline text-primary">15+ Yrs</p>
                <p className="text-[11px] text-on-surface-variant uppercase">Serving Patients</p>
              </div>
              <div>
                <p className="text-2xl font-bold font-headline text-primary">25,000+</p>
                <p className="text-[11px] text-on-surface-variant uppercase">Active Records</p>
              </div>
            </div>
          </div>
          <div className="md:col-span-6 h-64 sm:h-80 relative overflow-hidden border border-outline-variant">
            <img 
              src={STITCH_IMAGES.heroRoom} 
              alt="MedCore Clinical Facility" 
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Core Values Bento Grid */}
        <section className="space-y-6">
          <h3 className="text-xl sm:text-2xl font-headline font-semibold text-on-surface">
            Our Guiding Clinical Standards
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div key={idx} className="carbon-card bg-surface-container p-6 border-t-4 border-primary flex flex-col justify-between">
                  <div>
                    <div className="bg-background w-12 h-12 flex items-center justify-center mb-4 border border-outline-variant">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-lg font-headline font-semibold text-on-surface mb-2">{val.title}</h4>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">{val.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-outline-variant flex items-center gap-1.5 text-xs text-tertiary font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>MedCore Verified Standard</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Milestones / Timeline */}
        <section className="bg-surface-container-low border border-outline-variant p-6 sm:p-10 space-y-6">
          <h3 className="text-xl sm:text-2xl font-headline font-semibold text-on-surface">
            Clinical Milestones
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {milestones.map((m, i) => (
              <div key={i} className="bg-background border border-outline-variant p-4 space-y-2">
                <span className="text-xl font-bold font-headline text-primary block">{m.year}</span>
                <h4 className="text-sm font-semibold text-on-surface">{m.title}</h4>
                <p className="text-xs text-on-surface-variant leading-relaxed">{m.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary text-on-primary p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-headline font-bold mb-1">
              Experience the MedCore Standard
            </h3>
            <p className="text-xs sm:text-sm text-primary-fixed leading-relaxed max-w-lg">
              Book an appointment online in under two minutes or speak with our clinical care coordinators.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              to="/book"
              className="h-11 px-6 bg-background text-primary hover:bg-surface-container font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 rounded-none transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </Link>
            <Link
              to="/contact"
              className="h-11 px-5 border border-on-primary/40 hover:bg-on-primary/10 text-on-primary font-semibold text-xs sm:text-sm flex items-center justify-center transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
