import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Calendar, Clock, User, Mail, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';

const AppointmentsPage: React.FC = () => {
  const { appointments, doctors } = useAppContext();

  const getDoctor = (doctorId: string) => {
    return doctors.find(d => d.id === doctorId);
  };

  if (appointments.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">My Appointments</h1>
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">No appointments yet</h2>
            <p className="text-gray-600 mb-6">You haven't booked any appointments. Find a doctor and schedule your visit.</p>
            <a
              href="/"
              className="inline-flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Find Doctors
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Appointments</h1>
        
        <div className="space-y-6">
          {appointments.map(appointment => {
            const doctor = getDoctor(appointment.doctorId);
            if (!doctor) return null;

            return (
              <div key={appointment.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex flex-col lg:flex-row items-start lg:items-center space-y-4 lg:space-y-0 lg:space-x-6">
                  <img
                    src={doctor.profileImage}
                    alt={doctor.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-blue-50"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-xl font-semibold text-gray-900">{doctor.name}</h3>
                      <span className="flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        {appointment.status}
                      </span>
                    </div>
                    <p className="text-blue-600 font-medium mb-4">{doctor.specialization}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span>{format(new Date(appointment.date), 'MMM d, yyyy')}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span>{appointment.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-gray-400" />
                        <span>{appointment.patientName}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Mail className="h-4 w-4 text-gray-400" />
                        <span className="truncate">{appointment.email}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col space-y-2 lg:ml-6">
                    <span className="text-sm text-gray-500">
                      Booked on {format(new Date(appointment.createdAt), 'MMM d, yyyy')}
                    </span>
                    <div className="flex space-x-2">
                      <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium">
                        Reschedule
                      </button>
                      <button className="px-4 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm font-medium">
                        Cancel
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AppointmentsPage;