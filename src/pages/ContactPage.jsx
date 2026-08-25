import React, { useState } from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Car, 
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { CLINIC_INFO } from '../data/medcoreData';
import { api } from '../services/api';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [status, setStatus] = useState({ loading: false, success: null, error: null });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ loading: false, success: null, error: 'Please fill in all required fields.' });
      return;
    }

    setStatus({ loading: true, success: null, error: null });
    try {
      const resp = await api.submitContactForm(formData);
      setStatus({ loading: false, success: resp.message || 'Message sent successfully!', error: null });
      setFormData({ name: '', email: '', phone: '', subject: 'General Inquiry', message: '' });
    } catch (err) {
      setStatus({ loading: false, success: null, error: 'Failed to send message. Please try again or call us.' });
    }
  };

  return (
    <div className="w-full bg-background flex flex-col flex-grow pb-24 md:pb-12">
      <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        {/* Header */}
        <section className="border-b border-outline-variant pb-6">
          <div className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary mb-1">Clinic Center & Inquiries</div>
          <h1 className="text-3xl sm:text-4xl font-headline font-semibold text-on-surface tracking-tight mb-2">
            Contact & Operating Hours
          </h1>
          <p className="text-xs sm:text-base text-on-surface-variant max-w-2xl">
            Have questions about specialized services, insurance coverage, or directions to our facility? Our clinical team is ready to assist.
          </p>
          <div className="h-1 w-16 bg-primary mt-4"></div>
        </section>

        {/* Emergency Alert Banner */}
        <div className="bg-error-container border-l-4 border-error p-4 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-error shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm">
            <strong className="text-error font-bold block mb-0.5">Medical Emergency Notice</strong>
            <span className="text-on-error-container">
              If you are experiencing a life-threatening medical emergency, chest pain, or severe difficulty breathing, please call <strong>911</strong> or proceed immediately to the nearest hospital emergency room.
            </span>
          </div>
        </div>

        {/* Contact Form & Hours Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7 bg-surface-container p-6 sm:p-8 border border-outline-variant shadow-sm space-y-6">
            <div>
              <h2 className="text-xl font-headline font-semibold text-on-surface mb-1">
                Send a Message to Clinical Coordination
              </h2>
              <p className="text-xs text-on-surface-variant">
                Messages are reviewed by triage nurses within regular operating hours.
              </p>
            </div>

            {status.success && (
              <div className="bg-tertiary-container text-on-tertiary-container p-4 flex items-center gap-2 text-xs sm:text-sm">
                <CheckCircle2 className="w-4 h-4 text-tertiary shrink-0" />
                <span>{status.success}</span>
              </div>
            )}

            {status.error && (
              <div className="bg-error-container text-on-error-container p-4 flex items-center gap-2 text-xs sm:text-sm">
                <AlertCircle className="w-4 h-4 text-error shrink-0" />
                <span>{status.error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-on-surface-variant block mb-1">Full Name *</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Jane Doe"
                    className="carbon-input w-full h-10 px-3 text-xs sm:text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-on-surface-variant block mb-1">Email Address *</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jane@example.com"
                    className="carbon-input w-full h-10 px-3 text-xs sm:text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-on-surface-variant block mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="carbon-input w-full h-10 px-3 text-xs sm:text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-on-surface-variant block mb-1">Subject</label>
                  <select 
                    value={formData.subject}
                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                    className="carbon-input w-full h-10 px-3 text-xs sm:text-sm"
                  >
                    <option>General Inquiry</option>
                    <option>Insurance & Billing</option>
                    <option>Diagnostic Laboratory Question</option>
                    <option>Medical Records Request</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-on-surface-variant block mb-1">Message / Question *</label>
                <textarea 
                  rows={4}
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can our clinical staff assist you?"
                  className="carbon-input w-full p-3 text-xs sm:text-sm resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={status.loading}
                className="h-11 px-8 bg-primary text-on-primary font-semibold text-xs sm:text-sm hover:bg-primary-hover transition-colors flex items-center justify-center gap-2 rounded-none shadow-md disabled:opacity-70"
              >
                <Send className="w-4 h-4" />
                <span>{status.loading ? 'Sending Message...' : 'Submit Message'}</span>
              </button>
            </form>
          </div>

          {/* Right: Clinic Details & Hours */}
          <div className="lg:col-span-5 space-y-6">
            {/* Hours Box */}
            <div className="bg-surface-container p-6 border border-outline-variant shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-primary font-bold text-sm">
                <Clock className="w-5 h-5" />
                <span>Clinic Operating Schedule</span>
              </div>
              <div className="divide-y divide-outline-variant text-xs sm:text-sm">
                {CLINIC_INFO.hours.map((h, i) => (
                  <div key={i} className="py-2.5 flex justify-between items-center">
                    <span className="font-semibold text-on-surface">{h.days}</span>
                    <span className="text-on-surface-variant">{h.hours}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-outline-variant text-xs text-tertiary font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Same-day walk-in diagnostic triage open daily.</span>
              </div>
            </div>

            {/* Location & Parking */}
            <div className="bg-surface-container p-6 border border-outline-variant shadow-sm space-y-4 text-xs sm:text-sm">
              <div className="flex items-center gap-2 text-primary font-bold">
                <MapPin className="w-5 h-5" />
                <span>Facility Location & Parking</span>
              </div>
              <p className="text-on-surface-variant">
                <strong>{CLINIC_INFO.address}</strong>
              </p>
              <div className="p-3 bg-background border border-outline-variant space-y-2 text-xs">
                <div className="flex items-start gap-2">
                  <Car className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span><strong>Validated Patient Parking:</strong> Garage 2 on Parkway Blvd, Level P1 directly connects to Suite 402 elevators.</span>
                </div>
              </div>
              <div className="pt-2 border-t border-outline-variant flex flex-col gap-1.5 text-xs">
                <div>Phone: <a href={`tel:${CLINIC_INFO.phone}`} className="font-bold text-primary">{CLINIC_INFO.phone}</a></div>
                <div>Email: <span className="font-medium text-on-surface">{CLINIC_INFO.email}</span></div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
