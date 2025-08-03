import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock, DollarSign, Calendar } from 'lucide-react';
import type { Doctor } from '../types';

interface DoctorCardProps {
  doctor: Doctor;
}

const DoctorCard: React.FC<DoctorCardProps> = ({ doctor }) => {
  const getAvailabilityColor = (availability: string) => {
    switch (availability) {
      case 'Available':
        return 'bg-green-100 text-green-800';
      case 'Busy':
        return 'bg-yellow-100 text-yellow-800';
      case 'Unavailable':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
      <div className="p-6">
        <div className="flex items-start space-x-4">
          <img
            src={doctor.profileImage}
            alt={doctor.name}
            className="w-20 h-20 rounded-full object-cover border-4 border-blue-50"
          />
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start mb-2">
              <h3 className="text-xl font-semibold text-gray-900 truncate">{doctor.name}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getAvailabilityColor(doctor.availability)}`}>
                {doctor.availability}
              </span>
            </div>
            <p className="text-blue-600 font-medium mb-2">{doctor.specialization}</p>
            <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-400 mr-1" />
                <span>{doctor.rating}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-1" />
                <span>{doctor.experience} years</span>
              </div>
              <div className="flex items-center">
                <DollarSign className="h-4 w-4 mr-1" />
                <span>${doctor.consultationFee}</span>
              </div>
            </div>
            <p className="text-gray-600 text-sm line-clamp-2 mb-4">{doctor.description}</p>
          </div>
        </div>
        
        <div className="flex space-x-3">
          <Link
            to={`/doctor/${doctor.id}`}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-center font-medium"
          >
            View Profile
          </Link>
          {doctor.availability === 'Available' && (
            <Link
              to={`/book/${doctor.id}`}
              className="flex items-center px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors font-medium"
            >
              <Calendar className="h-4 w-4 mr-1" />
              Book Now
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorCard;