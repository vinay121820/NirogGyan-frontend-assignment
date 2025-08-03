export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  profileImage: string;
  availability: 'Available' | 'Unavailable' | 'Busy';
  experience: number;
  rating: number;
  consultationFee: number;
  description: string;
  education: string[];
  availableSlots: TimeSlot[];
}

export interface TimeSlot {
  id: string;
  date: string;
  time: string;
  isAvailable: boolean;
}

export interface Appointment {
  id: string;
  doctorId: string;
  patientName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

export interface AppContextType {
  doctors: Doctor[];
  appointments: Appointment[];
  addAppointment: (appointment: Omit<Appointment, 'id' | 'createdAt'>) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedSpecialization: string;
  setSelectedSpecialization: (spec: string) => void;
}