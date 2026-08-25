import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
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
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { api } from '../services/api';

export default function DoctorDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadDoctor() {
      setLoading(true);
      try {
        const doc = await api.getDoctorById(id);
        setDoctor(doc);
        setError(null);
      } catch (err) {
        setError(`Doctor '${id}' not found.`);
      } finally {
        setLoading(false);
      }
    }
    loadDoctor();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center">
        <div className="inline-block animate-spin w-8 h-8 border-4 border-primary border-t-transparent mb-4"></div>
        <p className="text-sm text-on-surface-variant font-semibold">Loading doctor credentials...</p>
      </div>
    );
  }

  if (error || !doctor) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-error mx-auto" />
        <h2 className="text-2xl font-headline font-semibold text-on-surface">Physician Not Found</h2>
        <p className="text-sm text-on-surface-variant">{error || 'The requested doctor profile could not be located.'}</p>
        <Link to="/doctors" className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-on-primary text-xs font-semibold">
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Staff Directory</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full bg-background flex flex-col flex-grow pb-36 sm:pb-28">
      {/* Directory Nav Bar */}
      <div className="bg-surface-container border-b border-outline-variant py-2.5 px-4 sm:px-8">
        <div className="max-w-6xl mx-auto flex justify-between items-center text-xs">
          <Link to="/doctors" className="hover:text-primary transition-colors flex items-center gap-1 text-on-surface-variant font-semibold">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Doctors</span>
          </Link>
          <span className="font-semibold text-on-surface bg-background px-2 py-0.5 border border-outline-variant">
            {doctor.name}
          </span>
        </div>
      </div>

      <main className="flex-grow w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* Profile Hero */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start bg-background">
          <div className="md:col-span-4 lg:col-span-3">
            <div className="aspect-[3/4] max-w-[240px] md:max-w-none mx-auto w-full bg-surface-container relative overflow-hidden shadow-sm border border-outline-variant">
              <img 
                alt={doctor.name} 
                className="w-full h-full object-cover grayscale-[10%] hover:grayscale-0 transition-all duration-300" 
                src={doctor.image}
              />
              <div className="absolute bottom-2 left-2 bg-on-surface/85 text-background text-[10px] px-2 py-0.5 font-semibold">
                Board Certified Specialist
              </div>
            </div>
          </div>

          <div className="md:col-span-8 lg:col-span-9 flex flex-col justify-center space-y-3 sm:space-y-4">
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-headline font-semibold text-on-background tracking-tight">
                {doctor.name}, {doctor.degrees}
              </h1>
              <p className="text-sm sm:text-lg text-primary font-body font-semibold mt-1">
                {doctor.title}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 sm:gap-4 text-xs sm:text-sm text-on-surface-variant">
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-secondary" />
                <span>{doctor.experience}</span>
              </div>
              <div className="flex items-center gap-1.5 text-tertiary font-semibold">
                <Star className="w-4 h-4 fill-tertiary text-tertiary" />
                <span>{doctor.rating} ({doctor.reviewCount || doctor.reviews || 100} Reviews)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-secondary" />
                <span>{doctor.clinicLocation || 'MedCore Central Clinic'}</span>
              </div>
            </div>

            <hr className="border-outline-variant w-full my-1 sm:my-2"/>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 pt-1 sm:pt-2 bg-surface-container-low p-3 sm:p-4 border border-outline-variant">
              <div>
                <p className="text-[10px] sm:text-xs text-on-surface-variant uppercase tracking-wider mb-0.5">Accepting New</p>
                <p className="text-xs sm:text-sm font-semibold text-on-background">{doctor.acceptingNew || 'Yes'}</p>
              </div>
              <div>
                <p className="text-[10px] sm:text-xs text-on-surface-variant uppercase tracking-wider mb-0.5">Wait Time</p>
                <p className="text-xs sm:text-sm font-semibold text-on-background">{doctor.waitTime || '< 15 Mins'}</p>
              </div>
              <div>
                <p className="text-[10px] sm:text-xs text-on-surface-variant uppercase tracking-wider mb-0.5">Languages</p>
                <p className="text-xs sm:text-sm font-semibold text-on-background">{doctor.languages || 'English'}</p>
              </div>
              <div>
                <p className="text-[10px] sm:text-xs text-on-surface-variant uppercase tracking-wider mb-0.5">Next Available</p>
                <p className="text-xs sm:text-sm font-semibold text-tertiary">{doctor.nextAvailable || 'Tomorrow'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="carbon-card bg-surface-container p-6 md:col-span-2 space-y-4 border border-transparent shadow-sm">
            <h2 className="text-xl font-headline font-semibold border-b border-outline-variant pb-2 flex items-center gap-2 text-on-surface">
              <User className="w-5 h-5 text-primary" />
              <span>Professional Biography</span>
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              {doctor.bioParagraph1}
            </p>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              {doctor.bioParagraph2}
            </p>
          </div>

          <div className="carbon-card bg-surface-container p-6 space-y-4 border border-transparent shadow-sm">
            <h2 className="text-xl font-headline font-semibold border-b border-outline-variant pb-2 flex items-center gap-2 text-on-surface">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <span>Specialties</span>
            </h2>
            <div className="flex flex-col gap-2">
              {(doctor.specialties || []).map((spec, i) => (
                <div key={i} className="bg-background border border-outline-variant px-3 py-2 text-xs sm:text-sm font-semibold text-on-background flex justify-between items-center">
                  <span>{spec.title}</span>
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                </div>
              ))}
            </div>
          </div>

          <div className="carbon-card bg-surface-container p-6 md:col-span-1 space-y-4 border border-transparent shadow-sm">
            <h2 className="text-xl font-headline font-semibold border-b border-outline-variant pb-2 flex items-center gap-2 text-on-surface">
              <GraduationCap className="w-5 h-5 text-primary" />
              <span>Education & Training</span>
            </h2>
            <ul className="space-y-3">
              {(doctor.education || []).map((edu, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <Building2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs sm:text-sm font-semibold text-on-background">{edu.degree}</p>
                    <p className="text-[11px] sm:text-xs text-on-surface-variant">{edu.institution}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="carbon-card bg-surface-container p-6 md:col-span-2 space-y-4 border border-transparent shadow-sm">
            <div className="flex justify-between items-center border-b border-outline-variant pb-2">
              <h2 className="text-xl font-headline font-semibold flex items-center gap-2 text-on-surface">
                <MessageSquare className="w-5 h-5 text-primary" />
                <span>Patient Reviews</span>
              </h2>
              <span className="text-xs font-semibold text-tertiary">Verified Patient Care</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {(doctor.reviews || []).map((rev, i) => (
                <div key={i} className="bg-background border border-outline-variant p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex text-tertiary">
                      {[...Array(rev.rating || 5)].map((_, rIdx) => (
                        <Star key={rIdx} className="w-3.5 h-3.5 fill-tertiary text-tertiary" />
                      ))}
                    </div>
                    <span className="text-xs text-on-surface-variant">{rev.timeAgo}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-on-background italic leading-relaxed">
                    "{rev.comment}"
                  </p>
                  <p className="text-xs font-semibold text-on-surface-variant">
                    — {rev.author}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Persistent Bottom Action Bar */}
      <div className="fixed bottom-14 md:bottom-0 left-0 w-full bg-background border-t border-outline-variant p-3 sm:p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-3">
          <div className="hidden sm:block">
            <p className="text-xs sm:text-sm font-semibold text-on-background">Consultation with {doctor.name}</p>
            <p className="text-[11px] text-on-surface-variant">Select a date, time, and service on the next step.</p>
          </div>
          <Link
            to="/book"
            className="w-full sm:w-auto bg-primary text-on-primary h-11 sm:h-12 px-6 sm:px-8 flex items-center justify-center font-semibold text-xs sm:text-sm rounded-none hover:bg-on-primary-fixed-variant transition-all active:scale-98 gap-2 shadow-md"
          >
            <Calendar className="w-4 h-4" />
            <span>Book with {doctor.name.split(' ')[1] || doctor.name}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
