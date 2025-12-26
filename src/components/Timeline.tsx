import React from 'react';
import { Calendar, MapPin, Building, GraduationCap, Briefcase, Award } from 'lucide-react';

const Timeline = () => {
  const timelineEvents = [
    {
      year: '2025',
      title: 'NITI Aayog Workshop Participation',
      organization: 'NITI Aayog, New Delhi',
      type: 'Government',
      icon: Building,
      description: 'Selected for exclusive deep-tech startup workshop under Frontier Technologies Cell',
      color: 'bg-orange-500'
    },
    {
      year: '2025',
      title: 'ISRO Technical Consultation',
      organization: 'NRSC/ISRO, Hyderabad',
      type: 'Government',
      icon: Building,
      description: 'Technical delegate for GIS data access and space-based geospatial applications',
      color: 'bg-blue-500'
    },
    {
      year: '2025',
      title: 'ITM SmartExam Hub Development',
      organization: 'ITM University',
      type: 'Project',
      icon: Award,
      description: 'Designed intelligent exam system with AI proctoring and blockchain verification',
      color: 'bg-green-500'
    },
    {
      year: '2025',
      title: 'NeuroChain-X Platform Launch',
      organization: 'Self-Initiated',
      type: 'Project',
      icon: Award,
      description: 'Built decentralized AI + blockchain platform for automated decision-making',
      color: 'bg-purple-500'
    },
    {
      year: '2024',
      title: 'Technical Intern',
      organization: 'SocialSeller',
      type: 'Experience',
      icon: Briefcase,
      description: 'Developed high-performance web applications and AI-powered chatbot systems',
      color: 'bg-indigo-500'
    },
    {
      year: '2024',
      title: 'Multiple Certifications',
      organization: 'Various Institutions',
      type: 'Education',
      icon: GraduationCap,
      description: 'Data Science, Cybersecurity CTF, Web Design, and Blockchain certifications',
      color: 'bg-teal-500'
    },
    {
      year: '2023',
      title: 'Software Engineer Certification',
      organization: 'ITM University',
      type: 'Education',
      icon: GraduationCap,
      description: 'Python Developer certification with Django, FastAPI, and AI/ML expertise',
      color: 'bg-cyan-500'
    },
    {
      year: '2023',
      title: 'BSc Completion',
      organization: 'Engineering College',
      type: 'Education',
      icon: GraduationCap,
      description: 'Bachelor of Science with focus on Computer Science and Mathematics',
      color: 'bg-emerald-500'
    },
    {
      year: '2022',
      title: 'BCA Program Start',
      organization: 'ITM University, Raipur',
      type: 'Education',
      icon: GraduationCap,
      description: 'Began Cloud Technology & Information Security specialization',
      color: 'bg-blue-500'
    },
    {
      year: '2020',
      title: 'Class XII Completion',
      organization: 'Saraswati Shishu Mandir',
      type: 'Education',
      icon: GraduationCap,
      description: 'Senior secondary education with Science and Mathematics focus',
      color: 'bg-gray-500'
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Government': return Building;
      case 'Project': return Award;
      case 'Experience': return Briefcase;
      case 'Education': return GraduationCap;
      default: return Calendar;
    }
  };

  return (
    <section id="timeline" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Professional Journey</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A chronological overview of key milestones, achievements, and experiences 
            that have shaped my expertise in technology and government collaboration.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500"></div>

          {/* Timeline Events */}
          <div className="space-y-8">
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative flex items-start space-x-6">
                {/* Timeline Dot */}
                <div className={`relative z-10 flex items-center justify-center w-16 h-16 ${event.color} rounded-full shadow-lg`}>
                  <event.icon className="w-8 h-8 text-white" />
                </div>

                {/* Event Content */}
                <div className="flex-1 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-900">{event.title}</h3>
                        <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                          event.type === 'Government' ? 'bg-orange-100 text-orange-800' :
                          event.type === 'Project' ? 'bg-green-100 text-green-800' :
                          event.type === 'Experience' ? 'bg-blue-100 text-blue-800' :
                          'bg-purple-100 text-purple-800'
                        }`}>
                          {event.type}
                        </span>
                      </div>
                      <h4 className="text-lg font-semibold text-blue-600 mb-2">{event.organization}</h4>
                      <p className="text-gray-700 leading-relaxed">{event.description}</p>
                    </div>
                    
                    <div className="sm:ml-6 sm:text-right mt-3 sm:mt-0">
                      <div className="flex items-center sm:justify-end space-x-2 text-gray-600">
                        <Calendar size={16} />
                        <span className="font-bold text-lg">{event.year}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Summary */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Journey Highlights</h3>
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-3xl font-bold text-white mb-2">5+</h4>
              <p className="text-blue-100">Years of Growth</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-white mb-2">10+</h4>
              <p className="text-blue-100">Major Milestones</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-white mb-2">2</h4>
              <p className="text-blue-100">Government Collaborations</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-white mb-2">15+</h4>
              <p className="text-blue-100">Projects Completed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;