import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Stethoscope, 
  HeartPulse, 
  Baby, 
  FlaskConical, 
  Syringe, 
  Activity, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  Calendar, 
  X, 
  FileText, 
  Sparkles,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { api } from '../services/api';
import { STITCH_IMAGES } from '../data/medcoreData';

export default function ServicesPage() {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [activeServiceModal, setActiveServiceModal] = useState(null);

  const filterCategories = ['All', 'Primary Care', 'Specialized', 'Diagnostics', 'Preventative', 'Family Health'];

  useEffect(() => {
    async function fetchServices() {
      setLoading(true);
      try {
        const data = await api.getServices(selectedFilter);
        setServices(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchServices();
  }, [selectedFilter]);

  const getServiceIcon = (iconName) => {
    switch (iconName) {
      case 'Stethoscope': return <Stethoscope className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />;
      case 'HeartPulse': return <HeartPulse className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />;
      case 'Baby': return <Baby className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />;
      case 'FlaskConical': return <FlaskConical className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />;
      case 'Syringe': return <Syringe className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />;
      case 'Activity': return <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />;
      default: return <Stethoscope className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />;
    }
  };

  const handleBookService = (service) => {
    navigate('/book', { state: { preselectedServiceId: service.id } });
  };

  return (
    <div className="w-full flex flex-col flex-grow bg-background pb-20 md:pb-10">
      <main className="flex-grow flex flex-col w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 sm:py-12 gap-8 sm:gap-10">
        {/* Hero Section */}
        <section className="flex flex-col gap-4 sm:gap-6 w-full max-w-3xl">
          <div className="flex flex-col gap-1.5 sm:gap-2">
            <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary">Department Directory</div>
            <h1 className="text-2xl sm:text-4xl font-headline font-semibold text-on-surface tracking-tight">
              Clinical Services
            </h1>
            <p className="text-xs sm:text-base font-body font-normal text-on-surface-variant max-w-2xl leading-relaxed">
              Comprehensive, evidence-based medical care designed for optimal patient outcomes. Explore our specialized departments and integrated diagnostic facilities.
            </p>
          </div>
          <div className="h-1 w-16 bg-primary"></div>
        </section>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 border-b border-outline-variant pb-3 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
          <span className="text-xs font-semibold text-secondary shrink-0 hidden sm:inline mr-1">Filter:</span>
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-3 sm:px-3.5 py-1.5 text-xs font-semibold rounded-none transition-all shrink-0 select-none ${
                selectedFilter === cat
                  ? 'bg-primary text-on-primary shadow-sm'
                  : 'bg-surface-container text-on-surface hover:bg-surface-container-high border border-outline-variant'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <section className="w-full">
          {loading ? (
            <div className="py-12 text-center">
              <div className="inline-block animate-spin w-8 h-8 border-4 border-primary border-t-transparent mb-4"></div>
              <p className="text-sm text-on-surface-variant">Syncing clinical services catalog...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 auto-rows-fr">
              {services.map((service) => {
                const isTwoCols = service.spansTwoCols;

                if (isTwoCols) {
                  return (
                    <div
                      key={service.id}
                      onClick={() => setActiveServiceModal(service)}
                      className="carbon-card bg-surface-container p-5 sm:p-6 flex flex-col gap-4 border border-transparent hover:border-outline-variant group cursor-pointer relative overflow-hidden md:col-span-2 lg:col-span-2 shadow-sm"
                    >
                      <div className="flex flex-col md:flex-row gap-4 sm:gap-6 h-full">
                        <div className="flex flex-col justify-between flex-1 gap-3 sm:gap-4">
                          <div>
                            <div className="flex items-center justify-between mb-3 sm:mb-4">
                              <div className="bg-background p-2.5 sm:p-3 inline-flex shadow-sm border border-outline-variant">
                                {getServiceIcon(service.iconName)}
                              </div>
                              <span className="text-[10px] sm:text-xs font-semibold bg-tertiary-container text-on-tertiary-container px-2.5 py-1">
                                {service.badge}
                              </span>
                            </div>
                            
                            <h3 className="text-lg sm:text-xl font-headline font-semibold text-on-surface mb-2 group-hover:text-primary transition-colors">
                              {service.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed max-w-lg mb-3 sm:mb-4">
                              {service.shortDesc}
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2 text-xs text-on-surface-variant mb-2">
                              {service.features.slice(0, 2).map((feat, idx) => (
                                <div key={idx} className="flex items-center gap-1.5">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-tertiary shrink-0" />
                                  <span className="line-clamp-1">{feat}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 sm:pt-4 border-t border-outline-variant mt-auto">
                            <Link 
                              to={`/services/${service.id}`}
                              onClick={(e) => e.stopPropagation()}
                              className="flex items-center gap-1.5 text-primary font-semibold text-xs sm:text-sm group-hover:underline"
                            >
                              <span>View Test Catalog</span>
                              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleBookService(service);
                              }}
                              className="px-4 py-1.5 bg-primary text-on-primary text-xs font-semibold hover:bg-primary-hover transition-colors rounded-none"
                            >
                              Book Lab Test
                            </button>
                          </div>
                        </div>

                        <div className="w-full md:w-2/5 h-44 md:h-auto bg-background relative overflow-hidden shadow-inner border border-outline-variant shrink-0">
                          <img 
                            src={service.image || STITCH_IMAGES.labDiagnostics}
                            alt="Laboratory Diagnostics"
                            className="w-full h-full object-cover grayscale-[25%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                          />
                          <div className="absolute top-2 right-2 bg-on-surface/80 text-background text-[9px] sm:text-[10px] px-2 py-0.5 font-mono">
                            CLIA #99D20847
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={service.id}
                    onClick={() => setActiveServiceModal(service)}
                    className="carbon-card bg-surface-container p-5 sm:p-6 flex flex-col justify-between gap-4 border border-transparent hover:border-outline-variant group cursor-pointer relative overflow-hidden shadow-sm"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-3 sm:mb-4">
                        <div className="bg-background p-2.5 sm:p-3 inline-flex shadow-sm border border-outline-variant">
                          {getServiceIcon(service.iconName)}
                        </div>
                        <span className="text-[10px] sm:text-[11px] font-semibold bg-surface-container-high px-2 py-0.5 text-secondary">
                          {service.category}
                        </span>
                      </div>

                      <div className="flex flex-col gap-1.5 sm:gap-2">
                        <h3 className="text-lg sm:text-xl font-headline font-semibold text-on-surface group-hover:text-primary transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed line-clamp-3">
                          {service.shortDesc}
                        </p>
                      </div>

                      <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-outline-variant space-y-1.5">
                        {service.features.slice(0, 2).map((feat, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 text-[11px] sm:text-xs text-on-surface-variant">
                            <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                            <span className="line-clamp-1">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 sm:pt-4 border-t border-outline-variant flex items-center justify-between mt-auto">
                      <Link 
                        to={`/services/${service.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 text-primary font-semibold text-xs sm:text-sm group-hover:underline"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleBookService(service);
                        }}
                        className="px-3 py-1 bg-surface-container-high hover:bg-primary hover:text-on-primary text-on-surface text-xs font-semibold transition-colors"
                      >
                        Book
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Quality Assurance Features */}
        <section className="bg-surface-container-low border border-outline-variant p-4 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div className="flex items-start gap-3 sm:gap-4">
            <div className="bg-primary text-on-primary p-2 shrink-0">
              <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h4 className="font-headline font-semibold text-xs sm:text-sm text-on-surface">Rapid Diagnostics</h4>
              <p className="text-[11px] sm:text-xs text-on-surface-variant mt-0.5 sm:mt-1">92% of routine blood tests returned within 24 hours.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:gap-4">
            <div className="bg-primary text-on-primary p-2 shrink-0">
              <FileText className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h4 className="font-headline font-semibold text-xs sm:text-sm text-on-surface">Digital Medical Portal</h4>
              <p className="text-[11px] sm:text-xs text-on-surface-variant mt-0.5 sm:mt-1">Encrypted patient chart sync across devices and labs.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 sm:gap-4">
            <div className="bg-primary text-on-primary p-2 shrink-0">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h4 className="font-headline font-semibold text-xs sm:text-sm text-on-surface">Physician Evaluation</h4>
              <p className="text-[11px] sm:text-xs text-on-surface-variant mt-0.5 sm:mt-1">Comprehensive notes & follow-up roadmaps with each test.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Service Detail Modal */}
      {activeServiceModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-on-surface/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-background max-w-2xl w-full border-t sm:border border-outline-variant shadow-2xl p-5 sm:p-8 relative max-h-[85vh] sm:max-h-[90vh] overflow-y-auto rounded-t-lg sm:rounded-none">
            <button
              onClick={() => setActiveServiceModal(null)}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 text-on-surface-variant hover:text-on-surface p-1.5 bg-surface-container"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4 pr-8">
              <div className="bg-surface-container p-2.5 sm:p-3 border border-outline-variant shrink-0">
                {getServiceIcon(activeServiceModal.iconName)}
              </div>
              <div>
                <span className="text-[10px] sm:text-xs font-semibold text-primary uppercase tracking-wider">
                  {activeServiceModal.category}
                </span>
                <h3 className="text-xl sm:text-2xl font-headline font-semibold text-on-surface">
                  {activeServiceModal.title}
                </h3>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-4 sm:mb-6">
              {activeServiceModal.fullDesc}
            </p>

            <div className="bg-surface-container p-3 sm:p-4 mb-4 sm:mb-6 border-l-4 border-primary">
              <h4 className="text-[11px] sm:text-xs uppercase tracking-wider font-bold text-on-surface mb-2 sm:mb-3">
                Key Diagnostic & Clinical Protocols
              </h4>
              <ul className="space-y-1.5 sm:space-y-2">
                {activeServiceModal.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-on-surface">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 text-xs bg-surface-container-low p-3 sm:p-4 border border-outline-variant mb-4 sm:mb-6">
              <div>
                <span className="text-secondary block text-[10px] sm:text-xs">Duration:</span>
                <strong>{activeServiceModal.duration}</strong>
              </div>
              <div>
                <span className="text-secondary block text-[10px] sm:text-xs">Availability:</span>
                <strong className="text-tertiary">Same-Day Slots</strong>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-secondary block text-[10px] sm:text-xs">Billing:</span>
                <strong>Direct / Insurance</strong>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pb-safe">
              <button
                onClick={() => {
                  const s = activeServiceModal;
                  setActiveServiceModal(null);
                  handleBookService(s);
                }}
                className="flex-1 h-11 sm:h-12 bg-primary text-on-primary font-semibold text-xs sm:text-sm hover:bg-primary-hover transition-colors flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book {activeServiceModal.title}</span>
              </button>
              <Link
                to={`/services/${activeServiceModal.id}`}
                onClick={() => setActiveServiceModal(null)}
                className="h-11 sm:h-12 px-6 border border-outline-variant hover:bg-surface-container text-on-surface font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center text-center"
              >
                Detailed Specs Page
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
