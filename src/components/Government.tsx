import { Building, Users, Award, Calendar, MapPin, ExternalLink, Shield, Satellite } from 'lucide-react';

const Government = () => {
  const collaborations = [
    {
      title: 'NITI Aayog – NDAP (National Data & Analytics Platform) Workshop',
      organization: 'NITI Aayog',
      role: 'Invited Participant',
      date: 'June 2025',
      location: 'New Delhi',
      icon: Building,
      gradient: 'from-orange-500 to-red-500',
      highlights: [
        'Selected among deep-tech innovators for exclusive workshop under Frontier Technologies Cell',
        'Aligned with Digital India & Aatmanirbhar Bharat vision',
        'Explored integration of 2,500+ datasets from 50+ ministries',
        'Worked with datasets from MoRTH, MoSPI, MoEFCC, MoHUA, Ministry of Commerce',
        'Engaged with policy leaders and senior officials from NITI Aayog'
      ],
      impact: 'Contributed to India’s data-driven policy making and GovTech transformation',
      status: 'Completed',
      mediaLink: null
    },
    {
      title: 'NRSC / ISRO – GIS Data Access Consultation',
      organization: 'ISRO / NRSC',
      role: 'Technical Delegate, DevNullX Technologies',
      date: 'July 2025',
      location: 'Hyderabad',
      icon: Satellite,
      gradient: 'from-blue-500 to-purple-500',
      highlights: [
        'Met with K. Abdul Hakeem, Deputy Director, Bhuvan Geoportal & Web Services, NRSC (ISRO)',
        'Aligned with policy guidance from Dr. Pawan Goenka, Chairman, IN-SPACe',
        'Focused on space-based geospatial data for private sector innovation',
        'Presented indigenous routing & logistics optimization engine',
        'Proposed disaster-resilient, terrain-aware trucking solutions'
      ],
      impact: 'Advancing India’s space-tech applications for civilian and commercial use',
      status: 'Ongoing',
      mediaLink: null
    }
  ];

  const policyAlignment = [
    {
      initiative: 'Digital India',
      description: 'Driving GovTech adoption through AI, blockchain, and geospatial analytics',
      icon: Shield
    },
    {
      initiative: 'Aatmanirbhar Bharat',
      description: 'Building indigenous, self-reliant technology ecosystems',
      icon: Award
    },
    {
      initiative: 'Space Policy 2023',
      description: 'Leveraging space-based data for innovative public and enterprise applications',
      icon: Satellite
    }
  ];

  return (
    <section
      id="government"
      className="py-20 bg-white"
      itemScope
      itemType="https://schema.org/Organization"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <header className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Government & Institutional Engagements
          </h2>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Collaborating with India’s premier institutions to advance public sector innovation,
            national digital initiatives, and deep-tech adoption.
          </p>
        </header>

        {/* Main Collaborations */}
        <div className="space-y-12 mb-16">
          {collaborations.map((collab, index) => (
            <article
              key={index}
              className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
              itemScope
              itemType="https://schema.org/Event"
            >
              <div className="p-8 lg:p-12">
                <div className="grid lg:grid-cols-3 gap-8">
                  
                  {/* Header */}
                  <div className="lg:col-span-3">
                    <div className="flex items-start space-x-4 mb-6">
                      <div className={`p-4 bg-gradient-to-r ${collab.gradient} rounded-xl`}>
                        <collab.icon className="w-8 h-8 text-white" aria-hidden="true" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2" itemProp="name">{collab.title}</h3>
                        <div className="flex flex-wrap items-center gap-4 text-gray-600 text-sm">
                          <span className="flex items-center space-x-1">
                            <Building size={16} aria-hidden="true" />
                            <span itemProp="organizer">{collab.organization}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Users size={16} aria-hidden="true" />
                            <span>{collab.role}</span>
                          </span>
                          <time className="flex items-center space-x-1" dateTime={collab.date}>
                            <Calendar size={16} aria-hidden="true" />
                            <span>{collab.date}</span>
                          </time>
                          <span className="flex items-center space-x-1" itemProp="location">
                            <MapPin size={16} aria-hidden="true" />
                            <span>{collab.location}</span>
                          </span>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              collab.status === 'Completed'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-blue-100 text-blue-800'
                            }`}>
                            {collab.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="lg:col-span-2">
                    <h4 className="font-semibold text-gray-900 text-lg mb-4">Key Highlights</h4>
                    <ul className="space-y-3">
                      {collab.highlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-gray-700 leading-relaxed">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Impact */}
                  <aside className="bg-white rounded-xl p-6 border border-gray-100">
                    <h4 className="font-semibold text-gray-900 text-lg mb-3">Impact & Contribution</h4>
                    <p className="text-gray-700 leading-relaxed" itemProp="description">{collab.impact}</p>
                    {collab.mediaLink && (
                      <a
                        href={collab.mediaLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center mt-4 text-blue-600 hover:underline"
                        aria-label="View Press or Media Coverage"
                      >
                        <ExternalLink size={16} className="mr-2" aria-hidden="true" />
                        View Press / Media Coverage
                      </a>
                    )}
                  </aside>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Policy Alignment */}
        <section>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">National Policy Alignment</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {policyAlignment.map((policy, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 text-center"
              >
                <div className="p-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl w-fit mx-auto mb-4">
                  <policy.icon className="w-6 h-6 text-white" aria-hidden="true" />
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">{policy.initiative}</h4>
                <p className="text-gray-600 leading-relaxed">{policy.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
};

export default Government;
