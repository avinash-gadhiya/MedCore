import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Award, 
  Star, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  User, 
  GraduationCap, 
  Building2, 
  ShieldCheck, 
  MessageSquare, 
  Clock, 
  ChevronRight
} from 'lucide-react';
import { api } from '../services/api';
import { DOCTOR_SARAH } from '../data/medcoreData';

export default function DoctorsPage() {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState(DOCTOR_SARAH);
  const [viewMode, setViewMode] = useState('profile'); // 'profile' or 'directory'

  useEffect(() => {
    async function loadDoctors() {
      setLoading(true);
      try {
        const list = await api.getDoctors();
        setDoctors(list);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadDoctors();
  }, []);

  const handleBookWithDoctor = (doc) => {
    navigate('/book', { state: { preselectedDoctorId: doc.id } });
  };

  return (
    <div className="w-full bg-background flex flex-col flex-grow pb-36 sm:pb-28">
      {/* Directory & Switch Bar */}
      <div className="bg-surface-container border-b border-outline-variant py-2.5 sm:py-3 px-3 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center text-xs gap-2">
          <div className="flex items-center gap-1.5">
            {viewMode === 'profile' ? (
              <button 
                onClick={() => setViewMode('directory')}
                className="hover:text-primary transition-colors flex items-center gap-1 text-on-surface-variant font-semibold text-[11px] sm:text-xs"
              >
                <span>Browse Full Medical Staff Directory ({doctors.length || 4} Specialists)</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button 
                onClick={() => setViewMode('profile')}
                className="hover:text-primary transition-colors flex items-center gap-1 text-on-surface-variant font-semibold text-[11px] sm:text-xs"
              >
                <span>Back to Featured Profile: Dr. Sarah Mitchell</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-secondary text-[10px] sm:text-xs hidden xs:inline">Active:</span>
            <span className="font-semibold text-on-surface bg-background px-2 py-0.5 border border-outline-variant text-[11px] sm:text-xs">
              {selectedDoctor.name}
            </span>
          </div>
        </div>
      </div>

      {viewMode === 'directory' ? (
        /* Medical Staff Directory View */
        <main className="flex-grow w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-headline font-semibold text-on-surface tracking-tight mb-1 sm:mb-2">
              Medical Staff Directory
            </h1>
            <p className="text-xs sm:text-sm text-on-surface-variant max-w-2xl">
              Meet our multidisciplinary team of clinicians, surgeons, and pathology directors committed to precision healthcare.
            </p>
          </div>

          {loading ? (
            <div className="py-12 text-center">
              <div className="inline-block animate-spin w-8 h-8 border-4 border-primary border-t-transparent mb-4"></div>
              <p className="text-sm text-on-surface-variant">Loading doctor credentials...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
              {doctors.map((doc) => (
                <div key={doc.id} className="bg-surface-container border border-outline-variant p-4 sm:p-6 flex flex-col justify-between group hover:border-primary transition-all shadow-sm">
                  <div className="flex gap-3 sm:gap-4">
                    <img 
                      src={doc.image} 
                      alt={doc.name} 
                      className="w-20 h-24 sm:w-24 sm:h-28 object-cover border border-outline-variant shrink-0"
                    />
                    <div className="space-y-1 flex-1">
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] sm:text-[11px] font-bold text-primary uppercase">{doc.specialty || 'Internal Medicine'}</span>
                        <span className="text-[10px] sm:text-xs bg-tertiary-container text-on-tertiary-container font-semibold px-2 py-0.5">
                          ★ {doc.rating}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-headline font-semibold text-on-surface">{doc.name}, {doc.degrees}</h3>
                      <p className="text-xs text-on-surface-variant line-clamp-2">{doc.title}</p>
                      <p className="text-[11px] sm:text-xs text-secondary pt-0.5">Exp: {doc.experience} | {doc.languages}</p>
                    </div>
                  </div>

                  <div className="pt-3 sm:pt-4 mt-3 sm:mt-4 border-t border-outline-variant flex items-center justify-between gap-2">
                    <Link
                      to={`/doctors/${doc.id}`}
                      className="text-xs text-primary font-semibold hover:underline flex items-center gap-1"
                    >
                      <span>View Bio & Reviews</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      onClick={() => handleBookWithDoctor(doc)}
                      className="px-3 sm:px-4 py-1.5 bg-primary text-on-primary text-xs font-semibold hover:bg-primary-hover transition-colors"
                    >
                      Book Visit
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      ) : (
        /* Full Profile View */
        <main className="flex-grow w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
          {/* Profile Identity */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8 items-start bg-background">
            <div className="md:col-span-4 lg:col-span-3">
              <div className="aspect-[3/4] max-w-[240px] md:max-w-none mx-auto w-full bg-surface-container relative overflow-hidden shadow-sm border border-outline-variant">
                <img 
                  alt={selectedDoctor.name} 
                  className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-300" 
                  src={selectedDoctor.image}
                />
                <div className="absolute bottom-2 left-2 bg-on-surface/85 text-background text-[9px] sm:text-[10px] px-2 py-0.5 font-semibold">
                  Board Certified Specialist
                </div>
              </div>
            </div>

            <div className="md:col-span-8 lg:col-span-9 flex flex-col justify-center space-y-3 sm:space-y-4">
              <div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-headline font-semibold text-on-background tracking-tight">
                  {selectedDoctor.name}, {selectedDoctor.degrees}
                </h1>
                <p className="text-sm sm:text-lg text-primary font-body font-semibold mt-0.5 sm:mt-1">
                  {selectedDoctor.title}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 sm:gap-4 text-xs sm:text-sm text-on-surface-variant">
                <div className="flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-secondary" />
                  <span>{selectedDoctor.experience}</span>
                </div>
                <div className="flex items-center gap-1 text-tertiary font-semibold">
                  <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-tertiary text-tertiary" />
                  <span>{selectedDoctor.rating} ({selectedDoctor.reviewCount || 128} Reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-secondary" />
                  <span>{selectedDoctor.clinicLocation || 'MedCore Central Clinic, Suite 402'}</span>
                </div>
              </div>

              <hr className="border-outline-variant w-full my-1 sm:my-2"/>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 pt-1 sm:pt-2 bg-surface-container-low p-3 sm:p-4 border border-outline-variant">
                <div>
                  <p className="text-[10px] sm:text-xs text-on-surface-variant uppercase tracking-wider mb-0.5">Accepting New</p>
                  <p className="text-xs sm:text-sm font-semibold text-on-background">{selectedDoctor.acceptingNew}</p>
                </div>
                <div>
                  <p className="text-[10px] sm:text-xs text-on-surface-variant uppercase tracking-wider mb-0.5">Wait Time</p>
                  <p className="text-xs sm:text-sm font-semibold text-on-background">{selectedDoctor.waitTime}</p>
                </div>
                <div>
                  <p className="text-[10px] sm:text-xs text-on-surface-variant uppercase tracking-wider mb-0.5">Languages</p>
                  <p className="text-xs sm:text-sm font-semibold text-on-background">{selectedDoctor.languages}</p>
                </div>
                <div>
                  <p className="text-[10px] sm:text-xs text-on-surface-variant uppercase tracking-wider mb-0.5">Next Available</p>
                  <p className="text-xs sm:text-sm font-semibold text-tertiary">{selectedDoctor.nextAvailable}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            <div className="carbon-card bg-surface-container p-4 sm:p-6 md:col-span-2 space-y-3 sm:space-y-4 border border-transparent shadow-sm">
              <h2 className="text-lg sm:text-xl font-headline font-semibold border-b border-outline-variant pb-2 flex items-center gap-2 text-on-surface">
                <User className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                <span>Professional Biography</span>
              </h2>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                {selectedDoctor.bioParagraph1}
              </p>
              <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                {selectedDoctor.bioParagraph2}
              </p>
            </div>

            <div className="carbon-card bg-surface-container p-4 sm:p-6 space-y-3 sm:space-y-4 border border-transparent shadow-sm">
              <h2 className="text-lg sm:text-xl font-headline font-semibold border-b border-outline-variant pb-2 flex items-center gap-2 text-on-surface">
                <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                <span>Specialties</span>
              </h2>
              <div className="flex flex-col gap-2">
                {selectedDoctor.specialties.map((spec, i) => (
                  <div key={i} className="bg-background border border-outline-variant px-3 py-2 text-xs sm:text-sm font-semibold text-on-background flex justify-between items-center">
                    <span>{spec.title}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                  </div>
                ))}
              </div>
            </div>

            <div className="carbon-card bg-surface-container p-4 sm:p-6 md:col-span-1 space-y-3 sm:space-y-4 border border-transparent shadow-sm">
              <h2 className="text-lg sm:text-xl font-headline font-semibold border-b border-outline-variant pb-2 flex items-center gap-2 text-on-surface">
                <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                <span>Education & Training</span>
              </h2>
              <ul className="space-y-3 sm:space-y-4">
                {selectedDoctor.education.map((edu, i) => (
                  <li key={i} className="flex items-start gap-2.5 sm:gap-3">
                    <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-secondary shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-on-background">{edu.degree}</p>
                      <p className="text-[11px] sm:text-xs text-on-surface-variant">{edu.institution}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="carbon-card bg-surface-container p-4 sm:p-6 md:col-span-2 space-y-3 sm:space-y-4 border border-transparent shadow-sm">
              <div className="flex justify-between items-center border-b border-outline-variant pb-2">
                <h2 className="text-lg sm:text-xl font-headline font-semibold flex items-center gap-2 text-on-surface">
                  <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  <span>Patient Reviews</span>
                </h2>
                <span className="text-[11px] sm:text-xs font-semibold text-tertiary">
                  Verified Ratings
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {selectedDoctor.reviews.map((rev, i) => (
                  <div key={i} className="bg-background border border-outline-variant p-3.5 sm:p-4 space-y-1.5 sm:space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex text-tertiary">
                        {[...Array(rev.rating)].map((_, rIdx) => (
                          <Star key={rIdx} className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-tertiary text-tertiary" />
                        ))}
                      </div>
                      <span className="text-[10px] sm:text-[11px] text-on-surface-variant">{rev.timeAgo}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-on-background italic leading-relaxed">
                      "{rev.comment}"
                    </p>
                    <p className="text-[11px] sm:text-xs font-semibold text-on-surface-variant">
                      — {rev.author}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      )}

      {/* Persistent Bottom Action Bar */}
      <div className="fixed bottom-14 md:bottom-0 left-0 w-full bg-background border-t border-outline-variant p-3 sm:p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <p className="text-xs sm:text-sm font-semibold text-on-background">Consultation with {selectedDoctor.name}</p>
            <p className="text-[11px] text-on-surface-variant">Select a date, time, and service on the next step.</p>
          </div>
          <button 
            onClick={() => handleBookWithDoctor(selectedDoctor)}
            className="w-full sm:w-auto bg-primary text-on-primary h-11 sm:h-12 px-6 sm:px-8 flex items-center justify-center font-semibold text-xs sm:text-sm rounded-none hover:bg-on-primary-fixed-variant transition-all active:scale-98 gap-2 shadow-md"
          >
            <Calendar className="w-4 h-4" />
            <span>Book with {selectedDoctor.name.split(' ')[1] || selectedDoctor.name}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
