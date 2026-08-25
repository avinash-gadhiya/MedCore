import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Calendar, 
  Clock, 
  ShieldCheck, 
  Stethoscope, 
  HeartPulse, 
  Baby, 
  FlaskConical, 
  Syringe, 
  Activity, 
  AlertCircle 
} from 'lucide-react';
import { api } from '../services/api';
import { STITCH_IMAGES } from '../data/medcoreData';

export default function ServiceDetailPage() {
  const { id } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadService() {
      setLoading(true);
      try {
        const s = await api.getServiceById(id);
        setService(s);
        setError(null);
      } catch (err) {
        setError(`Service '${id}' could not be located.`);
      } finally {
        setLoading(false);
      }
    }
    loadService();
  }, [id]);

  const getServiceIcon = (iconName) => {
    switch (iconName) {
      case 'Stethoscope': return <Stethoscope className="w-8 h-8 text-primary" />;
      case 'HeartPulse': return <HeartPulse className="w-8 h-8 text-primary" />;
      case 'Baby': return <Baby className="w-8 h-8 text-primary" />;
      case 'FlaskConical': return <FlaskConical className="w-8 h-8 text-primary" />;
      case 'Syringe': return <Syringe className="w-8 h-8 text-primary" />;
      case 'Activity': return <Activity className="w-8 h-8 text-primary" />;
      default: return <Stethoscope className="w-8 h-8 text-primary" />;
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <div className="inline-block animate-spin w-8 h-8 border-4 border-primary border-t-transparent mb-4"></div>
        <p className="text-sm text-on-surface-variant font-semibold">Loading clinical department data...</p>
      </div>
    );
  }

  if (error || !service) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-error mx-auto" />
        <h2 className="text-2xl font-headline font-semibold text-on-surface">Service Not Found</h2>
        <p className="text-sm text-on-surface-variant">{error || 'The requested clinical service is not listed.'}</p>
        <Link to="/services" className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-on-primary text-xs font-semibold">
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Clinical Services</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full bg-background flex flex-col flex-grow pb-24 md:pb-12">
      {/* Top Breadcrumb */}
      <div className="bg-surface-container border-b border-outline-variant py-2.5 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto flex justify-between items-center text-xs">
          <Link to="/services" className="hover:text-primary transition-colors flex items-center gap-1 text-on-surface-variant font-semibold">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Clinical Services</span>
          </Link>
          <span className="font-semibold text-on-surface bg-background px-2 py-0.5 border border-outline-variant">
            {service.title}
          </span>
        </div>
      </div>

      <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        {/* Service Hero */}
        <section className="bg-surface-container border border-outline-variant p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 shadow-sm">
          <div className="md:col-span-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-background p-3 border border-outline-variant shadow-sm">
                {getServiceIcon(service.iconName)}
              </div>
              <div>
                <span className="text-xs font-bold uppercase text-primary tracking-wider">{service.category}</span>
                <h1 className="text-2xl sm:text-4xl font-headline font-semibold text-on-surface">{service.title}</h1>
              </div>
            </div>
            <p className="text-xs sm:text-base text-on-surface-variant leading-relaxed">
              {service.fullDesc}
            </p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs">
              <span className="flex items-center gap-1.5 font-semibold text-on-surface">
                <Clock className="w-4 h-4 text-primary" />
                <span>Typical Duration: {service.duration}</span>
              </span>
              <span className="flex items-center gap-1.5 font-semibold text-tertiary">
                <ShieldCheck className="w-4 h-4" />
                <span>CLIA Accredited Clinical Standard</span>
              </span>
            </div>
          </div>

          <div className="md:col-span-4 bg-background p-6 border border-outline-variant flex flex-col justify-between space-y-4">
            <div>
              <span className="text-xs text-secondary block uppercase tracking-wider font-bold mb-1">Availability</span>
              <p className="text-lg font-bold text-tertiary">Same-Day Slots Open</p>
              <p className="text-xs text-on-surface-variant mt-1">Daily appointments: ~{service.availableSlotsDaily} slots</p>
            </div>
            <Link
              to="/book"
              className="w-full h-11 bg-primary text-on-primary font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 hover:bg-primary-hover transition-colors rounded-none shadow-sm"
            >
              <Calendar className="w-4 h-4" />
              <span>Book {service.title}</span>
            </Link>
          </div>
        </section>

        {/* Diagnostic Protocols & Features */}
        <section className="space-y-4">
          <h3 className="text-xl font-headline font-semibold text-on-surface">
            Included Clinical Protocols & Diagnostics
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.features.map((feat, i) => (
              <div key={i} className="bg-surface-container p-4 border border-outline-variant flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-semibold text-on-surface">{feat}</h4>
                  <p className="text-xs text-on-surface-variant mt-0.5">Comprehensive testing performed on site with rapid electronic result synchronization.</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
