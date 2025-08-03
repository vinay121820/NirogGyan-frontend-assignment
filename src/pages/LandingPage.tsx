import React from 'react';
import { useAppContext } from '../context/AppContext';
import SearchBar from '../components/SearchBar';
import DoctorCard from '../components/DoctorCard';
import { Users, Award, Clock } from 'lucide-react';

const LandingPage: React.FC = () => {
  const { doctors, searchTerm, selectedSpecialization } = useAppContext();

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialization = !selectedSpecialization || doctor.specialization === selectedSpecialization;
    return matchesSearch && matchesSpecialization;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              NirogGyan™ - Your Health, Our Priority
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Empowering healthcare providers with cutting-edge patient engagement solutions
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="flex items-center justify-center space-x-3">
                <Users className="h-8 w-8 text-blue-300" />
                <div>
                  <div className="text-2xl font-bold">{doctors.length}+</div>
                  <div className="text-blue-200">Expert Doctors</div>
                </div>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <Award className="h-8 w-8 text-blue-300" />
                <div>
                  <div className="text-2xl font-bold">15+</div>
                  <div className="text-blue-200">Specializations</div>
                </div>
              </div>
              <div className="flex items-center justify-center space-x-3">
                <Clock className="h-8 w-8 text-blue-300" />
                <div>
                  <div className="text-2xl font-bold">24/7</div>
                  <div className="text-blue-200">Available</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <SearchBar />
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Available Doctors
          </h2>
          <p className="text-gray-600">
            {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {filteredDoctors.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
              <Users className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No doctors found</h3>
            <p className="text-gray-600">Try adjusting your search criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map(doctor => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LandingPage;