import React from 'react';
import { Heart, BarChart3, MessageCircle, FileText, Users, Award, TrendingUp } from 'lucide-react';

const AboutPage: React.FC = () => {
  const features = [
    {
      icon: FileText,
      title: 'Smart Reports',
      description: 'Visually rich, easy-to-understand health reports that enhance patient trust.',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      icon: BarChart3,
      title: 'Health Insights Dashboard',
      description: 'Actionable analytics that help providers make smarter clinical decisions.',
      color: 'bg-green-100 text-green-600'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp Conversational AI',
      description: 'Engage patients instantly via personalized, automated communication.',
      color: 'bg-purple-100 text-purple-600'
    }
  ];

  const stats = [
    {
      icon: TrendingUp,
      value: '30%+',
      label: 'Brand Engagement Increase',
      color: 'text-green-600'
    },
    {
      icon: Users,
      value: '1000+',
      label: 'Healthcare Providers',
      color: 'text-blue-600'
    },
    {
      icon: Award,
      value: '99.9%',
      label: 'Uptime Guarantee',
      color: 'text-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-white p-4 rounded-full mr-4">
                <Heart className="h-12 w-12 text-blue-600" />
              </div>
              <h1 className="text-5xl md:text-6xl font-bold">
                NirogGyan
              </h1>
            </div>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-4xl mx-auto">
              A cutting-edge Patient Engagement SaaS platform built exclusively for healthcare providers
            </p>
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 text-blue-100">
              <span className="text-lg font-medium">🩺 Empowering Healthcare Innovation</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Our mission is to empower clinics, hospitals, and diagnostic centers to reconnect with their patients 
            and drive better health outcomes through data-driven innovation. We help providers increase brand 
            engagement by <span className="font-bold text-blue-600">30% or more</span> with our suite of intelligent tools.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow">
              <stat.icon className={`h-12 w-12 mx-auto mb-4 ${stat.color}`} />
              <div className={`text-3xl font-bold mb-2 ${stat.color}`}>{stat.value}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Features */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">Intelligent Tools Suite</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className={`w-16 h-16 rounded-full ${feature.color} flex items-center justify-center mb-6`}>
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Target Audience */}
        <div className="bg-white rounded-2xl shadow-lg p-12 mb-16">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-8">Who We Serve</h2>
          <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto leading-relaxed">
            Whether you're a <span className="font-semibold text-blue-600">single clinic</span> or a 
            <span className="font-semibold text-green-600"> multi-specialty hospital</span>, NirogGyan™ offers 
            scalable solutions to boost your digital engagement and elevate the patient experience.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            <div className="text-center p-6 bg-blue-50 rounded-xl">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900">Clinics</h3>
            </div>
            <div className="text-center p-6 bg-green-50 rounded-xl">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900">Hospitals</h3>
            </div>
            <div className="text-center p-6 bg-purple-50 rounded-xl">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900">Diagnostic Centers</h3>
            </div>
            <div className="text-center p-6 bg-orange-50 rounded-xl">
              <div className="w-12 h-12 bg-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-gray-900">Specialists</h3>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-4xl font-bold mb-6">🔗 Join the Healthcare Revolution Today</h2>
          <p className="text-xl mb-8 text-blue-100">
            Transform your patient engagement and drive better health outcomes with NirogGyan™
          </p>
          <a
            href="https://niroggyan.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            Visit niroggyan.com
            <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;