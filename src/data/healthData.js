export const healthData = {
  vitals: {
    heartRate: {
      value: 72,
      unit: "bpm",
      status: "normal",
      history: [68, 70, 72, 71, 73, 72, 74]
    },
    bloodPressure: {
      systolic: 120,
      diastolic: 80,
      unit: "mmHg",
      status: "normal",
      history: [
        { systolic: 118, diastolic: 78 },
        { systolic: 120, diastolic: 80 },
        { systolic: 122, diastolic: 82 },
        { systolic: 119, diastolic: 79 },
        { systolic: 120, diastolic: 80 },
        { systolic: 121, diastolic: 81 },
        { systolic: 120, diastolic: 80 }
      ]
    },
    bloodGlucose: {
      value: 95,
      unit: "mg/dL",
      status: "normal",
      history: [92, 94, 95, 93, 96, 95, 97]
    },
    weight: {
      value: 70,
      unit: "kg",
      status: "normal",
      history: [71, 70.5, 70, 70.2, 69.8, 70, 69.5]
    },
    bmi: {
      value: 23.5,
      unit: "kg/m²",
      status: "normal",
      category: "Normal"
    },
    temperature: {
      value: 98.6,
      unit: "°F",
      status: "normal"
    },
    oxygenLevel: {
      value: 98,
      unit: "%",
      status: "normal"
    }
  },
  weeklyTrends: {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    heartRate: [68, 70, 72, 71, 73, 72, 74],
    bloodPressure: [118, 120, 122, 119, 120, 121, 120],
    bloodGlucose: [92, 94, 95, 93, 96, 95, 97],
    weight: [71, 70.5, 70, 70.2, 69.8, 70, 69.5]
  },
  monthlyTrends: {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    heartRate: [70, 72, 71, 73],
    bloodPressure: [119, 120, 121, 120],
    bloodGlucose: [93, 95, 94, 96],
    weight: [70.5, 70, 69.8, 69.5]
  }
};

export const medicineReminders = [
  {
    id: 1,
    name: "Metformin 500mg",
    dosage: "1 tablet",
    frequency: "Twice daily",
    time: ["8:00 AM", "8:00 PM"],
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    status: "taken",
    notes: "Take after meals"
  },
  {
    id: 2,
    name: "Amlodipine 5mg",
    dosage: "1 tablet",
    frequency: "Once daily",
    time: ["9:00 AM"],
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    status: "pending",
    notes: "Take in the morning"
  },
  {
    id: 3,
    name: "Vitamin D3",
    dosage: "1 capsule",
    frequency: "Once daily",
    time: ["10:00 AM"],
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    status: "missed",
    notes: "Take after breakfast"
  },
  {
    id: 4,
    name: "Omega-3",
    dosage: "1 capsule",
    frequency: "Once daily",
    time: ["12:00 PM"],
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    status: "taken",
    notes: "Take with lunch"
  }
];

export const medicalRecords = [
  {
    id: 1,
    type: "Lab Report",
    name: "Complete Blood Count (CBC)",
    date: "2024-12-01",
    doctor: "Dr. Sarah Johnson",
    status: "normal",
    description: "All parameters within normal range"
  },
  {
    id: 2,
    type: "Lab Report",
    name: "Lipid Profile",
    date: "2024-11-28",
    doctor: "Dr. Sarah Johnson",
    status: "normal",
    description: "Cholesterol levels normal"
  },
  {
    id: 3,
    type: "Imaging",
    name: "Chest X-Ray",
    date: "2024-11-20",
    doctor: "Dr. Rajesh Patel",
    status: "normal",
    description: "No abnormalities detected"
  },
  {
    id: 4,
    type: "Lab Report",
    name: "HbA1c Test",
    date: "2024-11-15",
    doctor: "Dr. Lakshmi Iyer",
    status: "normal",
    description: "Blood sugar control good"
  },
  {
    id: 5,
    type: "Lab Report",
    name: "Thyroid Function Test",
    date: "2024-11-10",
    doctor: "Dr. Lakshmi Iyer",
    status: "borderline",
    description: "Slightly elevated TSH levels"
  }
];

export const prescriptions = [
  {
    id: 1,
    doctorName: "Dr. Sarah Johnson",
    doctorSpecialization: "Cardiologist",
    date: "2024-12-01",
    patientName: "John Doe",
    patientAge: 35,
    patientGender: "Male",
    diagnosis: "Mild Hypertension",
    medicines: [
      {
        name: "Amlodipine 5mg",
        dosage: "1 tablet",
        frequency: "Once daily",
        duration: "30 days",
        instructions: "Take in the morning after breakfast"
      },
      {
        name: "Metoprolol 25mg",
        dosage: "1 tablet",
        frequency: "Twice daily",
        duration: "30 days",
        instructions: "Take after meals"
      }
    ],
    notes: "Follow up after 30 days. Maintain regular exercise and low-sodium diet."
  },
  {
    id: 2,
    doctorName: "Dr. Lakshmi Iyer",
    doctorSpecialization: "Endocrinologist",
    date: "2024-11-15",
    patientName: "John Doe",
    patientAge: 35,
    patientGender: "Male",
    diagnosis: "Type 2 Diabetes",
    medicines: [
      {
        name: "Metformin 500mg",
        dosage: "1 tablet",
        frequency: "Twice daily",
        duration: "60 days",
        instructions: "Take after meals"
      },
      {
        name: "Vitamin D3 60000 IU",
        dosage: "1 capsule",
        frequency: "Once weekly",
        duration: "8 weeks",
        instructions: "Take after breakfast on Sunday"
      }
    ],
    notes: "Monitor blood sugar regularly. Follow diabetic diet. Exercise daily."
  }
];

export const patientProfile = {
  id: 1,
  name: "John Doe",
  email: "john.doe@example.com",
  phone: "+91 98765 43210",
  dateOfBirth: "1989-05-15",
  age: 35,
  gender: "Male",
  bloodGroup: "O+",
  address: "123, Main Street, Mumbai, Maharashtra",
  emergencyContact: {
    name: "Jane Doe",
    relationship: "Spouse",
    phone: "+91 98765 43211"
  },
  allergies: ["Penicillin"],
  chronicConditions: ["Type 2 Diabetes", "Mild Hypertension"],
  surgeries: ["Appendectomy - 2010"],
  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
};

export const healthTips = [
  {
    id: 1,
    title: "Stay Hydrated",
    description: "Drink at least 8 glasses of water daily to maintain proper body functions.",
    icon: "bi-droplet",
    category: "Nutrition"
  },
  {
    id: 2,
    title: "Regular Exercise",
    description: "Aim for at least 30 minutes of moderate exercise daily for better heart health.",
    icon: "bi-activity",
    category: "Fitness"
  },
  {
    id: 3,
    title: "Quality Sleep",
    description: "Get 7-8 hours of quality sleep each night to allow your body to recover.",
    icon: "bi-moon",
    category: "Lifestyle"
  },
  {
    id: 4,
    title: "Balanced Diet",
    description: "Include fruits, vegetables, whole grains, and lean proteins in your diet.",
    icon: "bi-basket",
    category: "Nutrition"
  },
  {
    id: 5,
    title: "Stress Management",
    description: "Practice meditation, yoga, or deep breathing to reduce stress levels.",
    icon: "bi-heart-pulse",
    category: "Mental Health"
  },
  {
    id: 6,
    title: "Regular Checkups",
    description: "Schedule regular health checkups to catch potential issues early.",
    icon: "bi-calendar-check",
    category: "Preventive"
  }
];

export const blogPosts = [
  {
    id: 1,
    title: "Understanding Heart Health: A Complete Guide",
    excerpt: "Learn about the importance of heart health and simple steps to keep your heart strong and healthy.",
    image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=600&h=400&fit=crop",
    category: "Heart Health",
    date: "2024-12-08",
    author: "Dr. Sarah Johnson",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "Managing Diabetes: Tips for a Healthy Life",
    excerpt: "Discover effective strategies to manage diabetes and maintain a healthy lifestyle.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop",
    category: "Diabetes",
    date: "2024-12-05",
    author: "Dr. Lakshmi Iyer",
    readTime: "7 min read"
  },
  {
    id: 3,
    title: "The Importance of Mental Health Awareness",
    excerpt: "Understanding mental health is crucial for overall well-being. Learn how to prioritize your mental health.",
    image: "https://images.unsplash.com/photo-1493836512294-502baa1986e2?w=600&h=400&fit=crop",
    category: "Mental Health",
    date: "2024-12-02",
    author: "Dr. Sanjay Gupta",
    readTime: "6 min read"
  },
  {
    id: 4,
    title: "Nutrition Basics: Building a Healthy Diet",
    excerpt: "A comprehensive guide to understanding nutrition and building a balanced diet for optimal health.",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop",
    category: "Nutrition",
    date: "2024-11-28",
    author: "Nutrition Team",
    readTime: "8 min read"
  }
];

export const hospitals = [
  {
    id: 1,
    name: "City General Hospital",
    address: "123 Hospital Road, Mumbai",
    phone: "+91 22 1234 5678",
    distance: "2.5 km",
    type: "General",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=300&fit=crop"
  },
  {
    id: 2,
    name: "Apollo Hospital",
    address: "456 Medical Center, Mumbai",
    phone: "+91 22 2345 6789",
    distance: "3.2 km",
    type: "Multi-specialty",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=400&h=300&fit=crop"
  },
  {
    id: 3,
    name: "Lilavati Hospital",
    address: "789 Health Avenue, Mumbai",
    phone: "+91 22 3456 7890",
    distance: "4.1 km",
    type: "Multi-specialty",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=400&h=300&fit=crop"
  },
  {
    id: 4,
    name: "Fortis Hospital",
    address: "101 Care Street, Mumbai",
    phone: "+91 22 4567 8901",
    distance: "5.0 km",
    type: "Multi-specialty",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=400&h=300&fit=crop"
  }
];

export const emergencyContacts = [
  {
    name: "National Emergency",
    number: "112",
    description: "All emergencies"
  },
  {
    name: "Ambulance",
    number: "102",
    description: "Medical emergency"
  },
  {
    name: "Police",
    number: "100",
    description: "Police assistance"
  },
  {
    name: "Fire",
    number: "101",
    description: "Fire emergency"
  },
  {
    name: "Poison Control",
    number: "1800-11-2355",
    description: "Poison emergencies"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Patient",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    rating: 5,
    text: "SmartCare has revolutionized how I manage my health. The appointment booking is seamless and the doctors are excellent. Highly recommended!"
  },
  {
    id: 2,
    name: "Priya Patel",
    role: "Patient",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    rating: 5,
    text: "The AI health assistant is amazing! It answers all my health questions quickly. The interface is beautiful and easy to use."
  },
  {
    id: 3,
    name: "Amit Kumar",
    role: "Patient",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    rating: 4,
    text: "Great platform for managing health records and appointments. The health tracking features help me stay on top of my wellness goals."
  }
];

export const faqs = [
  {
    id: 1,
    question: "How do I book an appointment?",
    answer: "You can book an appointment by navigating to the 'Find Doctors' section, selecting your preferred doctor, choosing a suitable date and time slot, and confirming your booking."
  },
  {
    id: 2,
    question: "Is my medical data secure?",
    answer: "Yes, we take data security seriously. All your medical information is encrypted and stored securely. We comply with healthcare data protection regulations."
  },
  {
    id: 3,
    question: "Can I cancel or reschedule my appointment?",
    answer: "Yes, you can cancel or reschedule your appointment through the Patient Dashboard. Go to the Appointments section and select the appointment you wish to modify."
  },
  {
    id: 4,
    question: "How does the AI Health Assistant work?",
    answer: "The AI Health Assistant (MediBot) uses advanced natural language processing to understand your health queries and provide relevant information. It's designed for educational purposes and not for medical diagnosis."
  },
  {
    id: 5,
    question: "Are the consultations covered by insurance?",
    answer: "Insurance coverage depends on your insurance provider and policy. Please check with your insurance company to understand your coverage for telemedicine and in-person consultations."
  },
  {
    id: 6,
    question: "How do I access my medical records?",
    answer: "You can access all your medical records, including lab reports and prescriptions, through the Medical Records section in your Patient Dashboard."
  }
];
