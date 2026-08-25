import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  UserCheck, 
  Calendar, 
  FlaskConical, 
  Pill, 
  FileText, 
  Download, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  RefreshCw 
} from 'lucide-react';
import { api } from '../services/api';

export default function PatientPortalPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadPortal = async () => {
    setLoading(true);
    try {
      const portalData = await api.getPatientPortalData();
      setData(portalData);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPortal();
  }, []);

  return (
    <div className="w-full bg-background flex flex-col flex-grow pb-24 md:pb-12">
      <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        {/* Header */}
        <section className="border-b border-outline-variant pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary mb-1">Secure Patient Portal</div>
            <h1 className="text-2xl sm:text-4xl font-headline font-semibold text-on-surface tracking-tight">
              Patient Medical Records & Appointments
            </h1>
            <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
              Encrypted patient access. Synchronized in real time with MedCore Clinical Systems.
            </p>
          </div>
          <button
            onClick={loadPortal}
            className="h-10 px-4 border border-outline-variant hover:bg-surface-container text-xs font-semibold flex items-center gap-2 self-start sm:self-auto"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Sync Data</span>
          </button>
        </section>

        {loading ? (
          <div className="py-16 text-center">
            <div className="inline-block animate-spin w-8 h-8 border-4 border-primary border-t-transparent mb-4"></div>
            <p className="text-sm text-on-surface-variant font-semibold">Decrypting patient health records...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Appointments & Lab Results */}
            <div className="lg:col-span-8 space-y-8">
              {/* Upcoming Appointments */}
              <div className="bg-surface-container border border-outline-variant p-6 space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-outline-variant pb-3">
                  <div className="flex items-center gap-2 text-on-surface font-headline font-semibold text-lg">
                    <Calendar className="w-5 h-5 text-primary" />
                    <span>Scheduled Appointments</span>
                  </div>
                  <Link to="/book" className="text-xs text-primary font-semibold hover:underline flex items-center gap-1">
                    <span>+ Book New</span>
                  </Link>
                </div>

                <div className="space-y-3">
                  {(data?.upcomingAppointments || []).map((appt, i) => (
                    <div key={i} className="bg-background border border-outline-variant p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-primary">{appt.service?.title || 'General Medicine'}</span>
                          <span className="text-[10px] bg-tertiary-container text-on-tertiary-container font-semibold px-2 py-0.5">
                            {appt.status || 'CONFIRMED'}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-on-surface">
                          {appt.doctor?.name || 'Dr. Sarah Mitchell, MD'}
                        </p>
                        <p className="text-xs text-on-surface-variant">
                          {appt.dateString} at <strong>{appt.timeSlot}</strong> (Suite 402)
                        </p>
                      </div>
                      <div className="text-right flex flex-col sm:items-end gap-1">
                        <span className="text-[11px] font-mono text-secondary">REF: #{appt.referenceId}</span>
                        <span className="text-[11px] text-tertiary font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Check-in Open
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Lab Results */}
              <div className="bg-surface-container border border-outline-variant p-6 space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-outline-variant pb-3">
                  <div className="flex items-center gap-2 text-on-surface font-headline font-semibold text-lg">
                    <FlaskConical className="w-5 h-5 text-primary" />
                    <span>Diagnostic Lab Results</span>
                  </div>
                  <span className="text-xs text-secondary font-mono">CLIA Certified</span>
                </div>

                <div className="divide-y divide-outline-variant">
                  {(data?.recentLabResults || []).map((lab) => (
                    <div key={lab.id} className="py-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <div>
                        <h4 className="text-sm font-semibold text-on-surface">{lab.testName}</h4>
                        <p className="text-xs text-on-surface-variant">
                          Tested: {lab.date} &bull; Reviewed by {lab.doctor}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs px-2 py-0.5 bg-tertiary-container text-on-tertiary-container font-semibold">
                          {lab.status}
                        </span>
                        <button className="text-xs text-primary font-semibold hover:underline flex items-center gap-1">
                          <Download className="w-3.5 h-3.5" />
                          <span>PDF Report</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Prescriptions & Profile */}
            <div className="lg:col-span-4 space-y-6">
              {/* Prescriptions */}
              <div className="bg-surface-container p-6 border border-outline-variant shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-on-surface font-headline font-semibold text-lg border-b border-outline-variant pb-3">
                  <Pill className="w-5 h-5 text-primary" />
                  <span>Active Prescriptions</span>
                </div>
                <div className="space-y-3 text-xs sm:text-sm">
                  {(data?.activePrescriptions || []).map((rx, idx) => (
                    <div key={idx} className="bg-background border border-outline-variant p-3 space-y-1">
                      <div className="font-semibold text-on-surface">{rx.name}</div>
                      <p className="text-xs text-on-surface-variant">Dosage: {rx.dosage}</p>
                      <div className="flex justify-between items-center pt-2 text-xs text-secondary border-t border-outline-variant/60">
                        <span>Refills: <strong>{rx.refillsLeft} left</strong></span>
                        <button className="text-primary font-semibold hover:underline">Request Refill</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Patient Care Support */}
              <div className="bg-primary text-on-primary p-6 space-y-3">
                <h4 className="font-headline font-semibold text-base">Need Care Assistance?</h4>
                <p className="text-xs text-primary-fixed leading-relaxed">
                  Our nursing staff is available for non-emergency clinical questions directly through the secure message queue.
                </p>
                <Link
                  to="/contact"
                  className="inline-block px-4 py-2 bg-background text-primary text-xs font-semibold hover:bg-surface-container transition-colors"
                >
                  Send Nurse Message
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
