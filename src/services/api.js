import { 
  SERVICES, 
  DOCTOR_SARAH, 
  OTHER_DOCTORS, 
  HEALTH_TIPS, 
  CLINIC_INFO, 
  WHY_CHOOSE_US,
  STITCH_IMAGES 
} from '../data/medcoreData';

// API Base configuration for future backend integration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const USE_MOCK = !import.meta.env.VITE_API_BASE_URL;

// Combine all doctors
const ALL_DOCTORS = [
  DOCTOR_SARAH,
  ...OTHER_DOCTORS.map(doc => ({
    ...doc,
    image: doc.id === 'dr-marcus-vance' 
      ? 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800'
      : doc.id === 'dr-amara-patel'
      ? 'https://images.unsplash.com/photo-1594824813628-9844e1837f59?auto=format&fit=crop&q=80&w=800'
      : 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=800',
    bioParagraph1: `${doc.name} is an esteemed specialist at MedCore with over ${doc.experience} of dedicated clinical practice.`,
    bioParagraph2: `They have spearheaded numerous initiatives in ${doc.specialty.toLowerCase()} and integrated evidence-based diagnostic protocols into daily patient care.`,
    clinicLocation: "MedCore Central Clinic, Cambridge",
    specialties: [
      { title: doc.specialty, icon: "CheckCircle2" },
      { title: "Clinical Consultations", icon: "CheckCircle2" },
      { title: "Preventative Diagnostics", icon: "CheckCircle2" }
    ],
    education: [
      { degree: "Doctor of Medicine (MD)", institution: "Harvard Medical School" },
      { degree: "Residency & Fellowship", institution: "Brigham and Women's Hospital" },
      { degree: "Board Certification", institution: `American Board of ${doc.specialty}` }
    ],
    reviews: [
      {
        author: "Sarah L.",
        timeAgo: "1 week ago",
        rating: 5,
        comment: `Excellent care from ${doc.name}. Very thorough and compassionate.`
      },
      {
        author: "Robert M.",
        timeAgo: "3 weeks ago",
        rating: 5,
        comment: "The diagnosis was accurate and the treatment plan resolved my issue quickly."
      }
    ]
  }))
];

// Helper to simulate network latency for realistic UX
const simulateDelay = (ms = 150) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * MedCore API Service
 * Fully structured for both mock state and real REST/GraphQL APIs
 */
export const api = {
  // Services
  async getServices(category = 'All') {
    if (USE_MOCK) {
      await simulateDelay();
      if (category === 'All') return SERVICES;
      return SERVICES.filter(s => s.category === category);
    }
    const res = await fetch(`${API_BASE_URL}/services?category=${encodeURIComponent(category)}`);
    if (!res.ok) throw new Error('Failed to fetch services');
    return res.json();
  },

  async getServiceById(id) {
    if (USE_MOCK) {
      await simulateDelay();
      const service = SERVICES.find(s => s.id === id);
      if (!service) throw new Error(`Service ${id} not found`);
      return service;
    }
    const res = await fetch(`${API_BASE_URL}/services/${id}`);
    if (!res.ok) throw new Error('Failed to fetch service details');
    return res.json();
  },

  // Doctors
  async getDoctors(specialty = 'All') {
    if (USE_MOCK) {
      await simulateDelay();
      if (specialty === 'All') return ALL_DOCTORS;
      return ALL_DOCTORS.filter(d => d.specialty === specialty || d.title.includes(specialty));
    }
    const res = await fetch(`${API_BASE_URL}/doctors?specialty=${encodeURIComponent(specialty)}`);
    if (!res.ok) throw new Error('Failed to fetch doctors');
    return res.json();
  },

  async getDoctorById(id) {
    if (USE_MOCK) {
      await simulateDelay();
      const doc = ALL_DOCTORS.find(d => d.id === id);
      if (!doc) throw new Error(`Doctor ${id} not found`);
      return doc;
    }
    const res = await fetch(`${API_BASE_URL}/doctors/${id}`);
    if (!res.ok) throw new Error('Failed to fetch doctor profile');
    return res.json();
  },

  // Health Tips / Blog Articles
  async getHealthTips(category = 'All') {
    if (USE_MOCK) {
      await simulateDelay();
      if (category === 'All') return HEALTH_TIPS;
      return HEALTH_TIPS.filter(t => t.category === category);
    }
    const res = await fetch(`${API_BASE_URL}/health-tips?category=${encodeURIComponent(category)}`);
    if (!res.ok) throw new Error('Failed to fetch health tips');
    return res.json();
  },

  async getHealthTipById(id) {
    if (USE_MOCK) {
      await simulateDelay();
      const tip = HEALTH_TIPS.find(t => t.id === id);
      if (!tip) throw new Error(`Health tip ${id} not found`);
      return tip;
    }
    const res = await fetch(`${API_BASE_URL}/health-tips/${id}`);
    if (!res.ok) throw new Error('Failed to fetch article');
    return res.json();
  },

  // Appointment Booking
  async createAppointment(appointmentPayload) {
    if (USE_MOCK) {
      await simulateDelay(300);
      const booking = {
        ...appointmentPayload,
        referenceId: `MC-${Math.floor(100000 + Math.random() * 900000)}`,
        status: 'CONFIRMED',
        createdAt: new Date().toISOString()
      };
      
      // Save in local storage for demonstration
      try {
        const existing = JSON.parse(localStorage.getItem('medcore_bookings') || '[]');
        localStorage.setItem('medcore_bookings', JSON.stringify([booking, ...existing]));
      } catch (e) {}

      return booking;
    }
    const res = await fetch(`${API_BASE_URL}/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(appointmentPayload)
    });
    if (!res.ok) throw new Error('Failed to create appointment');
    return res.json();
  },

  // Patient Portal Mock Data
  async getPatientPortalData(email = '') {
    await simulateDelay();
    let userBookings = [];
    try {
      const stored = JSON.parse(localStorage.getItem('medcore_bookings') || '[]');
      userBookings = stored;
    } catch (e) {}

    return {
      upcomingAppointments: userBookings.length > 0 ? userBookings : [
        {
          referenceId: "MC-849201",
          dateString: "October 10, 2024",
          timeSlot: "10:00 AM",
          service: SERVICES[0],
          doctor: DOCTOR_SARAH,
          status: "CONFIRMED"
        }
      ],
      recentLabResults: [
        {
          id: "LAB-2024-89",
          testName: "Comprehensive Metabolic Panel (CMP)",
          date: "Sep 28, 2024",
          status: "Normal",
          doctor: "Dr. Sarah Mitchell",
          downloadUrl: "#"
        },
        {
          id: "LAB-2024-74",
          testName: "Lipid Profile & HbA1c",
          date: "Aug 15, 2024",
          status: "Optimal",
          doctor: "Dr. Marcus Vance",
          downloadUrl: "#"
        }
      ],
      activePrescriptions: [
        {
          name: "Omega-3 Pure Clinical Concentrate",
          dosage: "1000mg Daily",
          refillsLeft: 2,
          prescribedBy: "Dr. Sarah Mitchell"
        }
      ]
    };
  },

  // Contact Form Submission
  async submitContactForm(formData) {
    if (USE_MOCK) {
      await simulateDelay(250);
      return { success: true, message: "Your message has been received. A clinic coordinator will respond within 2-4 hours." };
    }
    const res = await fetch(`${API_BASE_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    if (!res.ok) throw new Error('Failed to submit message');
    return res.json();
  }
};
