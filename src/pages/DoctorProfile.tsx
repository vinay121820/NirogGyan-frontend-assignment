import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Star, Clock, DollarSign, Calendar, MapPin, Phone, Mail, Award } from 'lucide-react';
import { format } from 'date-fns';

const DoctorProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { doctors } = useAppContext();
  
  const doctor = doctors.find(d => d.id === id);

  if (!doctor) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Doctor not found</h2>
          <Link to="/" className="text-blue-600 hover:text-blue-800">
            Back to doctors list
          </Link>
        </div>
      </div>
    );
  }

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

  const groupSlotsByDate = (slots: typeof doctor.availableSlots) => {
    const grouped: { [date: string]: typeof slots } = {};
    slots.forEach(slot => {
      if (!grouped[slot.date]) {
        grouped[slot.date] = [];
      }
      grouped[slot.date].push(slot);
    });
    return grouped;
  };

  const groupedSlots = groupSlotsByDate(doctor.availableSlots);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <Link 
          to="/" 
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6 transition-colors"
        >
          ← Back to Doctors
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Doctor Info */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
              <div className="flex flex-col md:flex-row items-start space-y-4 md:space-y-0 md:space-x-6">
                <img
                  src={doctor.profileImage}
                  alt={doctor.name}
                  className="w-32 h-32 rounded-full object-cover border-4 border-blue-100"
                />
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2 md:mb-0">{doctor.name}</h1>
                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${getAvailabilityColor(doctor.availability)} self-start`}>
                      {doctor.availability}
                    </span>
                  </div>
                  <p className="text-xl text-blue-600 font-semibold mb-4">{doctor.specialization}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="flex items-center space-x-2">
                      <Star className="h-5 w-5 text-yellow-400" />
                      <span className="font-semibold">{doctor.rating}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-gray-400" />
                      <span>{doctor.experience} years</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-5 w-5 text-green-500" />
                      <span>${doctor.consultationFee}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-5 w-5 text-blue-500" />
                      <span>{doctor.availableSlots.length} slots</span>
                    </div>
                  </div>

                  <p className="text-gray-700 leading-relaxed">{doctor.description}</p>
                </div>
              </div>
            </div>

            {/* Education & Credentials */}
            <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Award className="h-6 w-6 mr-2 text-blue-600" />
                Education & Credentials
              </h2>
              <div className="space-y-3">
                {doctor.education.map((edu, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                    <p className="text-gray-700">{edu}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Address</p>
                    <p className="text-gray-900">Medical Center Plaza</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="text-gray-900">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-gray-900">contact@healthcare.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Section */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Available Time Slots</h2>
              
              {doctor.availability === 'Available' ? (
                <>
                  {Object.keys(groupedSlots).length === 0 ? (
                    <p className="text-gray-600 text-center py-4">No slots available at the moment</p>
                  ) : (
                    <div className="space-y-4 mb-6">
                      {Object.entries(groupedSlots).map(([date, slots]) => (
                        <div key={date}>
                          <h3 className="font-semibold text-gray-900 mb-2">
                            {format(new Date(date), 'EEEE, MMM d')}
                          </h3>
                          <div className="grid grid-cols-2 gap-2">
                            {slots.map(slot => (
                              <div
                                key={slot.id}
                                className="p-2 text-center border border-blue-200 rounded-md text-sm text-blue-700 bg-blue-50"
                              >
                                {slot.time}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <Link
                    to={`/book/${doctor.id}`}
                    className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-center block"
                  >
                    Book Appointment
                  </Link>
                </>
              ) : (
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">Doctor is currently {doctor.availability.toLowerCase()}</p>
                  <p className="text-sm text-gray-500">Please check back later or contact the office</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;