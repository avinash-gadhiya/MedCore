// Exact images extracted from Stitch project 13099493340706223633
export const STITCH_IMAGES = {
  heroRoom: "https://lh3.googleusercontent.com/aida-public/AB6AXuAkard7mtodOMb_3qYy7XkyIzphRfI4o5aHYib2J0mKmg1RPRzZG0v14dVmqlaKsVJwzYIEhzFda_1FWhW0iuiCDLL3nOw-JsiqvS4hLhFAn4dJTqsIHtIyvjts8y3ZKmtYQDk2L_GlBLELSG5UEttC9K5K4P2gORPgHSE3HjZHvnNxFZoL-_9HAWRrTb5FrVe4tyjpPqvbcM3tyQgU24H0PZornL6uYmz9CBZs9VrKM6YcC9d54O7wCA",
  nutritionSalad: "https://lh3.googleusercontent.com/aida-public/AB6AXuCVawZN3wxDYvf-B5maOXNZm1k9KZk2ZXFCIi_MJqOhvI9c4iBvJ1WSMlQLu6em7ESdLpWETayEWOuXPCJ0IOjzy1oGGVAkQrLXBPxZzxJoaOqi53asbDrbsD-JzMuRhCKLWPuBLW4Y2NVTQA2GXljVcZgIdy1YN1aNqv_wbUpj80gCjs37OtZdTwdb6UO01EwOWJXk2lbXraCfmhKuZowGmhYPn-xKcr_SwM4ja97F2mnUleWc4AwrXQ",
  wearableWatch: "https://lh3.googleusercontent.com/aida-public/AB6AXuCcr1KW0pPLS_vFuwfl7tO3mp5ragSAfPrj9dy641gaUKKJl_v3VO3CqXpPH5Wd1SyG_ZqjAskdINNgFbpwoKfi6NDd0S_gOTs-7HgLgkHiDe_JCxsHxqW_XC6poGhJFsBk34rmDlJRL31osRvP1C8UNMFYdVescTpJF5GIBGokKanYlX-HYEZKR_R790VzYvRA2Dq0gI9_KeEip848nXo_bGdHUuNV9E5O62l9C2Al1s5kGf4SU-k_Fw",
  drSarahMitchell: "https://lh3.googleusercontent.com/aida-public/AB6AXuCHSqSCg-pWw1FPD6gBgdQhVBWMyaZSTA6444iVGsGInypy8vXKYo22dVlirWuA7oiyjMdFv_x96FJKvZKxCR-v6IO5TmS0Cy0lXVH7BIX8Mmj67Ma8fY0SpJ1MX3gGCfMm-QUCzl0VrRb1jk9YGjlbLUaC3Kev0KtcpVTtA0DMY9xtazcYmNyHAANwW5_DjZPITOLaVuko9oIYmmyGYKg73ulWTxsInQNtbD0PHqtx-WYZl4Jya4GT2w",
  labDiagnostics: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFM9lvouOZCh72EGes_PtEns1cIH8S-JrTKv01QQUWN1taKa9u3yU0-PF151WB6qD81xtnVEXl9dySHkmWQyG5ZkfrBQRmhgF9N1MArNPjb4iXQjsikmt4KNIbJe6SZhy_Ge6opctN-Hsr0KM4uUn6_iWs6R_Uo1XRdIiJAv3MeLNVTZFIiBLUUCbO_DT-Vt0AjmFkV4qqQManOU75_cIHSQeR9kjfixotaoF2E3osSr4bc5TEdMaKdQ",
  abstractPattern: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnmoH9TusotOxK9w2KtJkWmwKpavKiUNyU2IXBmiYFSxxSqtP5Xd4oyj2XOR2SXCaa-hArMXmUED3u3nBQYwkcJjbSRX5LWfhM-IME6RtC70HORXRUWowJcvn1e6YEQZag31o-69kMrRn-xK88kLTqEP6cY0SVPYnNLaqcApN2wVn6UEWdFJDb1t1Ohz2dZpunhpqpAcllIvJIySvbwnLH2-OJ21NJjPm6rzRCxXFBPB_CIEdj8n_V_w"
};

export const CLINIC_INFO = {
  name: "MedCore",
  tagline: "Expert Care for Your Family",
  subtitle: "Comprehensive, compassionate, and cutting-edge medical care designed around your life. Experience healthcare with clarity and precision.",
  address: "MedCore Central Clinic, Suite 402, 100 Medical Center Parkway, Cambridge, MA",
  phone: "+1 (555) 328-8900",
  email: "care@medcore-health.com",
  emergencyPhone: "911 (US) or +1 (555) 911-CORE",
  hours: [
    { days: "Monday - Friday", hours: "07:30 AM - 08:00 PM" },
    { days: "Saturday", hours: "08:30 AM - 05:00 PM" },
    { days: "Sunday", hours: "09:00 AM - 02:00 PM (Urgent Care)" },
  ]
};

export const SERVICES = [
  {
    id: "general-medicine",
    title: "General Medicine",
    shortDesc: "Primary care focusing on comprehensive health management, preventative screenings, and diagnosis of acute and chronic adult illnesses.",
    fullDesc: "Our General Medicine division provides longitudinal primary care for adults of all ages. We emphasize preventative screening, routine physical examinations, early disease detection, and chronic disorder stabilization with personalized care roadmaps.",
    iconName: "Stethoscope",
    category: "Primary Care",
    badge: "Most Popular",
    duration: "30 mins",
    availableSlotsDaily: 18,
    features: [
      "Annual preventative wellness examinations",
      "Hypertension and lipid management",
      "Diabetes monitoring & lifestyle interventions",
      "Acute illness management (infections, allergies, fatigue)",
      "Prescription review & clinical lab diagnostics"
    ]
  },
  {
    id: "cardiology",
    title: "Cardiology",
    shortDesc: "Advanced cardiovascular care including diagnostic electrocardiography, stress testing, and management of complex heart conditions.",
    fullDesc: "MedCore's Cardiology department is staffed by premier cardiologists equipped with non-invasive and invasive diagnostic technologies. We manage coronary artery disease, heart rhythm abnormalities, hypertension, and post-cardiac rehabilitation.",
    iconName: "HeartPulse",
    category: "Specialized",
    badge: "Specialist Care",
    duration: "45 mins",
    availableSlotsDaily: 10,
    features: [
      "12-Lead Electrocardiogram (ECG) and Holter monitoring",
      "Echocardiography & cardiac ultrasound",
      "Cardiovascular risk scoring & cholesterol profiling",
      "Heart failure & arrhythmia therapeutic regimens",
      "Pre-operative cardiovascular risk clearances"
    ]
  },
  {
    id: "pediatrics",
    title: "Pediatrics",
    shortDesc: "Specialized medical care for infants, children, and adolescents focusing on developmental tracking and early intervention.",
    fullDesc: "Dedicated to the physical, emotional, and social development of youth from birth through young adulthood. Our board-certified pediatricians partner with families to support every milestone with gentle, child-friendly care.",
    iconName: "Baby",
    category: "Family Health",
    badge: "Family Focused",
    duration: "30 mins",
    availableSlotsDaily: 14,
    features: [
      "Well-child visits and developmental tracking",
      "Childhood immunization & travel vaccines",
      "Pediatric asthma and allergy management",
      "Nutrition & growth milestone assessments",
      "Same-day sick visits for acute conditions"
    ]
  },
  {
    id: "laboratory-diagnostics",
    title: "Laboratory Diagnostics",
    shortDesc: "State-of-the-art on-site pathology and clinical laboratory services providing rapid, highly accurate molecular, hematological, and biochemical profiling.",
    fullDesc: "Our automated clinical pathology facility provides high-throughput, CLIA-certified diagnostics. Patients receive test results directly into their secure portal with doctor annotations within 2 to 24 hours.",
    iconName: "FlaskConical",
    category: "Diagnostics",
    badge: "Fast Results",
    duration: "15 mins",
    availableSlotsDaily: 35,
    spansTwoCols: true,
    image: STITCH_IMAGES.labDiagnostics,
    features: [
      "Comprehensive Metabolic Panel (CMP) & Complete Blood Count (CBC)",
      "Lipid panel, HbA1c & endocrine hormone assays",
      "Molecular PCR testing & viral diagnostics",
      "Urinalysis, culture & sensitivity testing",
      "Same-day digital portal results with physician commentary"
    ]
  },
  {
    id: "immunization",
    title: "Immunization",
    shortDesc: "Comprehensive vaccination programs for seasonal influenza, travel prophylaxis, and standard pediatric/adult immunization schedules.",
    fullDesc: "Protect yourself and your community with MedCore's complete immunization service. We maintain full supplies of seasonal flu vaccines, pneumococcal, shingles, hepatitis, HPV, tetanus boosters, and international travel prophylaxis.",
    iconName: "Syringe",
    category: "Preventative",
    badge: "Walk-ins Welcome",
    duration: "15 mins",
    availableSlotsDaily: 25,
    features: [
      "Seasonal influenza & COVID-19 boosters",
      "Adult booster immunizations (Tdap, Shingrix, MMR)",
      "CDC-recommended international travel vaccinations",
      "Pre-travel consultation and immunization records certification",
      "Digital immunization pass integration"
    ]
  },
  {
    id: "neurology-specialist",
    title: "Neurology & Wellness",
    shortDesc: "Comprehensive neurological consultations for headaches, sleep disturbances, peripheral neuropathy, and cognitive assessments.",
    fullDesc: "Our neurology specialists conduct in-depth assessments for neuro-wellness, migraine management, neuromuscular disorders, and memory evaluations using precision neurological diagnostics.",
    iconName: "Activity",
    category: "Specialized",
    badge: "Specialist Care",
    duration: "50 mins",
    availableSlotsDaily: 8,
    features: [
      "Headache and migraine diagnostic protocols",
      "Neuropathy & nerve conduction assessments",
      "Cognitive wellness & baseline memory profiling",
      "Sleep hygiene & restless leg therapeutic plans"
    ]
  }
];

export const DOCTOR_SARAH = {
  id: "dr-sarah-mitchell",
  name: "Dr. Sarah Mitchell",
  degrees: "MD, FACP",
  title: "Lead Specialist in Internal Medicine & Wellness",
  image: STITCH_IMAGES.drSarahMitchell,
  experience: "15+ Years Experience",
  rating: "4.9",
  reviewCount: 128,
  clinicLocation: "MedCore Central Clinic, Suite 402",
  acceptingNew: "Yes",
  waitTime: "< 15 Mins",
  languages: "English, Spanish",
  nextAvailable: "Tomorrow, 9:00 AM",
  bioParagraph1: "Dr. Sarah Mitchell is a board-certified internal medicine physician dedicated to providing comprehensive, patient-centered care. With over 15 years of clinical experience, she specializes in managing complex chronic conditions, preventive health, and holistic wellness strategies.",
  bioParagraph2: "She believes in building long-term relationships with her patients, emphasizing clear communication and collaborative decision-making to achieve optimal health outcomes. Prior to joining MedCore, Dr. Mitchell served as the Chief Resident at University Hospital, where she developed specialized protocols for integrated wellness care.",
  specialties: [
    { title: "Internal Medicine", icon: "CheckCircle2" },
    { title: "Preventive Care", icon: "CheckCircle2" },
    { title: "Holistic Wellness", icon: "CheckCircle2" },
    { title: "Chronic Disease Management", icon: "CheckCircle2" }
  ],
  education: [
    {
      degree: "Doctor of Medicine (MD)",
      institution: "Johns Hopkins University School of Medicine",
      icon: "GraduationCap"
    },
    {
      degree: "Residency in Internal Medicine",
      institution: "Massachusetts General Hospital",
      icon: "Building2"
    },
    {
      degree: "Board Certification",
      institution: "American Board of Internal Medicine (ABIM)",
      icon: "Award"
    }
  ],
  reviews: [
    {
      author: "Michael T.",
      timeAgo: "2 weeks ago",
      rating: 5,
      comment: "Dr. Mitchell is incredibly thorough and truly listens. I never feel rushed during my appointments, and she explains complex medical terms in a way that is easy to understand."
    },
    {
      author: "Elena R.",
      timeAgo: "1 month ago",
      rating: 5,
      comment: "A fantastic experience from start to finish. Her focus on overall wellness, rather than just treating symptoms, has made a huge difference in my daily life."
    },
    {
      author: "David K.",
      timeAgo: "1 month ago",
      rating: 5,
      comment: "Prompt, extraordinarily knowledgeable, and very kind. The entire MedCore clinic staff runs on time and with total professionalism."
    },
    {
      author: "Rachel S.",
      timeAgo: "2 months ago",
      rating: 5,
      comment: "She caught a subtle metabolic imbalance that two previous doctors had overlooked. Highly recommended for anyone seeking rigorous, compassionate medicine."
    }
  ]
};

export const OTHER_DOCTORS = [
  {
    id: "dr-marcus-vance",
    name: "Dr. Marcus Vance",
    degrees: "MD, FACC",
    title: "Director of Cardiovascular Medicine",
    specialty: "Cardiology",
    experience: "18+ Years",
    rating: "4.95",
    reviews: 142,
    acceptingNew: "Yes",
    nextAvailable: "Today, 3:30 PM",
    languages: "English, French"
  },
  {
    id: "dr-amara-patel",
    name: "Dr. Amara Patel",
    degrees: "MD, FAAP",
    title: "Chief of Pediatric Medicine",
    specialty: "Pediatrics",
    experience: "12+ Years",
    rating: "4.92",
    reviews: 98,
    acceptingNew: "Yes",
    nextAvailable: "Tomorrow, 11:00 AM",
    languages: "English, Hindi"
  },
  {
    id: "dr-julian-ross",
    name: "Dr. Julian Ross",
    degrees: "MD, PhD",
    title: "Clinical Diagnostics & Pathology Director",
    specialty: "Pathology & Diagnostics",
    experience: "16+ Years",
    rating: "4.88",
    reviews: 76,
    acceptingNew: "Yes",
    nextAvailable: "Thursday, 10:00 AM",
    languages: "English, German"
  }
];

export const HEALTH_TIPS = [
  {
    id: "cognitive-health-diet",
    category: "Nutrition",
    date: "Oct 12, 2024",
    readTime: "4 min read",
    title: "Optimizing Your Diet for Cognitive Health",
    summary: "Recent studies highlight the critical connection between metabolic health and long-term cognitive function in adults.",
    image: STITCH_IMAGES.nutritionSalad,
    author: "Dr. Sarah Mitchell, MD",
    content: [
      "The gut-brain axis is one of the most dynamic frontiers in preventative medicine. Clinical research consistently demonstrates that diets high in antioxidant-dense leafy vegetables, polyphenols, and omega-3 fatty acids significantly protect neural pathways from micro-inflammatory damage.",
      "Key dietary elements to incorporate weekly include cold-water fatty fish (salmon, sardines), extra-virgin olive oil with high oleocanthal content, dark leafy greens (kale, spinach), and antioxidant berries.",
      "Maintaining stable glucose regulation throughout the day also prevents the cognitive fog and energy dips associated with metabolic volatility."
    ]
  },
  {
    id: "wearable-health-data",
    category: "Technology",
    date: "Oct 05, 2024",
    readTime: "5 min read",
    title: "Understanding Wearable Health Data",
    summary: "How our clinic integrates data from personal health devices to provide a more comprehensive view of your wellness.",
    image: STITCH_IMAGES.wearableWatch,
    author: "Dr. Marcus Vance, MD",
    content: [
      "Modern consumer wearables capture millions of data points each month—from heart rate variability (HRV) and resting pulse to VO2 max estimates and sleep stage durations.",
      "At MedCore, we securely connect with Apple Health, Garmin, and Fitbit metrics to identify trends long before symptoms emerge. For example, a persistent decrease in nighttime HRV often flags early immune stress or overtraining.",
      "During your clinical review, our physicians contextualize your wearable telemetry with verified laboratory diagnostics for precision prevention."
    ]
  }
];

export const WHY_CHOOSE_US = [
  {
    icon: "Stethoscope",
    title: "Experienced Doctors",
    description: "Our team of board-certified specialists brings decades of clinical excellence and a commitment to evidence-based medicine."
  },
  {
    icon: "MonitorCheck",
    title: "Modern Tech",
    description: "We integrate the latest diagnostic technologies and data systems to provide accurate assessments and streamlined care."
  },
  {
    icon: "ShieldCheck",
    title: "Patient-First",
    description: "Every protocol and facility is designed around patient comfort, data security, and transparent communication."
  }
];
