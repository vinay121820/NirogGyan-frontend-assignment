import  type { Doctor } from '../types';

export const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiology',
    profileImage: 'https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    availability: 'Available',
    experience: 12,
    rating: 4.9,
    consultationFee: 150,
    description: 'Experienced cardiologist specializing in heart disease prevention and treatment. Board-certified with over 12 years of experience.',
    education: ['MD from Harvard Medical School', 'Residency at Johns Hopkins', 'Fellowship in Interventional Cardiology'],
    availableSlots: [
      { id: '1-1', date: '2025-01-10', time: '09:00', isAvailable: true },
      { id: '1-2', date: '2025-01-10', time: '10:30', isAvailable: true },
      { id: '1-3', date: '2025-01-10', time: '14:00', isAvailable: true },
      { id: '1-4', date: '2025-01-11', time: '09:00', isAvailable: true },
      { id: '1-5', date: '2025-01-11', time: '11:00', isAvailable: true },
      { id: '1-6', date: '2025-01-12', time: '08:30', isAvailable: true },
    ]
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialization: 'Dermatology',
    profileImage: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    availability: 'Available',
    experience: 8,
    rating: 4.8,
    consultationFee: 120,
    description: 'Dermatologist specializing in skin cancer detection, cosmetic procedures, and general dermatology.',
    education: ['MD from Stanford University', 'Dermatology Residency at UCSF', 'Board Certified Dermatologist'],
    availableSlots: [
      { id: '2-1', date: '2025-01-10', time: '10:00', isAvailable: true },
      { id: '2-2', date: '2025-01-10', time: '15:30', isAvailable: true },
      { id: '2-3', date: '2025-01-11', time: '09:30', isAvailable: true },
      { id: '2-4', date: '2025-01-11', time: '13:00', isAvailable: true },
      { id: '2-5', date: '2025-01-12', time: '10:00', isAvailable: true },
    ]
  },
  {
    id: '3',
    name: 'Dr. Emily Rodriguez',
    specialization: 'Pediatrics',
    profileImage: 'https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    availability: 'Busy',
    experience: 15,
    rating: 4.9,
    consultationFee: 130,
    description: 'Pediatrician with extensive experience in child healthcare, vaccination programs, and developmental assessments.',
    education: ['MD from Yale School of Medicine', 'Pediatric Residency at Boston Children\'s Hospital', 'Board Certified Pediatrician'],
    availableSlots: [
      { id: '3-1', date: '2025-01-13', time: '09:00', isAvailable: true },
      { id: '3-2', date: '2025-01-13', time: '11:30', isAvailable: true },
      { id: '3-3', date: '2025-01-14', time: '14:00', isAvailable: true },
    ]
  },
  {
    id: '4',
    name: 'Dr. David Wilson',
    specialization: 'Orthopedics',
    profileImage: 'https://images.pexels.com/photos/5452274/pexels-photo-5452274.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    availability: 'Available',
    experience: 20,
    rating: 4.7,
    consultationFee: 180,
    description: 'Orthopedic surgeon specializing in sports medicine, joint replacements, and trauma surgery.',
    education: ['MD from University of Pennsylvania', 'Orthopedic Surgery Residency at Mayo Clinic', 'Sports Medicine Fellowship'],
    availableSlots: [
      { id: '4-1', date: '2025-01-10', time: '08:00', isAvailable: true },
      { id: '4-2', date: '2025-01-10', time: '13:30', isAvailable: true },
      { id: '4-3', date: '2025-01-11', time: '10:00', isAvailable: true },
      { id: '4-4', date: '2025-01-11', time: '15:00', isAvailable: true },
      { id: '4-5', date: '2025-01-12', time: '09:00', isAvailable: true },
    ]
  },
  {
    id: '5',
    name: 'Dr. Lisa Thompson',
    specialization: 'Neurology',
    profileImage: 'https://images.pexels.com/photos/5452290/pexels-photo-5452290.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    availability: 'Available',
    experience: 10,
    rating: 4.8,
    consultationFee: 200,
    description: 'Neurologist specializing in epilepsy, headache disorders, and neurodegenerative diseases.',
    education: ['MD from UCLA', 'Neurology Residency at UCSF', 'Epilepsy Fellowship at Cleveland Clinic'],
    availableSlots: [
      { id: '5-1', date: '2025-01-11', time: '08:30', isAvailable: true },
      { id: '5-2', date: '2025-01-11', time: '12:00', isAvailable: true },
      { id: '5-3', date: '2025-01-12', time: '14:30', isAvailable: true },
      { id: '5-4', date: '2025-01-13', time: '10:00', isAvailable: true },
    ]
  },
  {
    id: '6',
    name: 'Dr. James Parker',
    specialization: 'Internal Medicine',
    profileImage: 'https://images.pexels.com/photos/5452207/pexels-photo-5452207.jpeg?auto=compress&cs=tinysrgb&w=300&h=300&fit=crop',
    availability: 'Unavailable',
    experience: 18,
    rating: 4.6,
    consultationFee: 140,
    description: 'Internal medicine physician with expertise in diabetes management, hypertension, and preventive care.',
    education: ['MD from Northwestern University', 'Internal Medicine Residency at Northwestern Memorial', 'Board Certified Internist'],
    availableSlots: []
  }
];