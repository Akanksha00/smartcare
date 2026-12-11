export const appointmentsData = [
  {
    id: 1,
    doctorId: 1,
    doctorName: "Dr. Sarah Johnson",
    doctorSpecialization: "Cardiologist",
    doctorImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop",
    patientName: "John Doe",
    date: "2024-12-15",
    time: "10:00 AM",
    reason: "Regular heart checkup",
    status: "confirmed",
    type: "In-person"
  },
  {
    id: 2,
    doctorId: 3,
    doctorName: "Dr. Priya Sharma",
    doctorSpecialization: "Dermatologist",
    doctorImage: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop",
    patientName: "John Doe",
    date: "2024-12-18",
    time: "2:30 PM",
    reason: "Skin consultation",
    status: "pending",
    type: "In-person"
  },
  {
    id: 3,
    doctorId: 4,
    doctorName: "Dr. Amit Kumar",
    doctorSpecialization: "Orthopedic Surgeon",
    doctorImage: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop",
    patientName: "John Doe",
    date: "2024-12-10",
    time: "11:00 AM",
    reason: "Knee pain consultation",
    status: "completed",
    type: "In-person"
  },
  {
    id: 4,
    doctorId: 2,
    doctorName: "Dr. Rajesh Patel",
    doctorSpecialization: "Neurologist",
    doctorImage: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop",
    patientName: "John Doe",
    date: "2024-12-05",
    time: "3:00 PM",
    reason: "Headache consultation",
    status: "cancelled",
    type: "Video"
  }
];

export const timeSlots = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
  "4:30 PM",
  "5:00 PM"
];

export const appointmentTypes = [
  { value: "in-person", label: "In-Person Visit" },
  { value: "video", label: "Video Consultation" },
  { value: "phone", label: "Phone Consultation" }
];
