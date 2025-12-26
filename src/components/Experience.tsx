import React from 'react';
import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Software & Cloud Developer',
      company: 'Devnullx Technologies (SIIC Kanpur)',
      period: 'May 2025 - Present  ',
      location: 'Remote / On-site',
      type: 'Startup',
      description:
        'Worked on end-to-end development of scalable software solutions, integrating AI, Blockchain, and Cloud technologies for diverse startup and enterprise clients.',
      achievements: [
        'Developed full-stack web applications and interactive dashboards using React, Django, and FastAPI',
        'Deployed scalable cloud infrastructure on AWS with Docker and CI/CD pipelines',
        'Collaborated with blockchain and AI teams to integrate advanced functionalities',
        'Delivered MVPs for clients, reducing time-to-market by 35% and boosting early adoption'
      ],
      technologies: ['React', 'Django', 'FastAPI', 'AWS', 'Docker', 'Blockchain', 'AI/ML']
    },
    {
      title: 'Technical Intern',
      company: 'SocialSeller',
      period: 'Sep - Dec 2024',
      location: 'Remote',
      type: 'Internship',
      description:
        'Developed and optimized high-performance web and e-commerce applications, including AI-powered chatbots and admin systems for startups and online businesses.',
      achievements: [
        'Built responsive e-commerce platforms and custom web apps for startup clients',
        'Implemented AI chatbot assistants to improve customer engagement and support',
        'Optimized admin panels for better operational efficiency and faster workflows',
        'Collaborated with product and design teams to deliver feature-rich applications'
      ],
      technologies: ['Python', 'Django', 'JavaScript', 'AI/ML', 'REST APIs', 'E-commerce']
    },
    {
      title: 'Freelance Software Developer',
      company: 'Self-employed / Fiverr',
      period: 'Jan 2025 - Present',
      location: 'Remote',
      type: 'Freelance',
      description:
        'Delivered custom websites, software applications, and automation tools for global clients, ensuring high performance, security, and scalability.',
      achievements: [
        'Completed 20+ freelance projects across web, mobile, and automation domains',
        'Built portfolio websites, SaaS dashboards, and AI-integrated applications',
        'Customized cloud deployments and DevOps workflows for small businesses',
        'Achieved 100% client satisfaction rating with repeat project requests'
      ],
      technologies: ['React', 'Node.js', 'Python', 'AWS', 'MongoDB', 'openstack']
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Professional Experience</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Building innovative solutions and contributing to projects in AI, Cloud, Blockchain,
            E-commerce, and Full Stack Development for startups, enterprises, and global clients.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <div className="p-8">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                        <Briefcase className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900">{exp.title}</h3>
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                        {exp.type}
                      </span>
                    </div>
                    <h4 className="text-xl font-semibold text-blue-600 mb-3">{exp.company}</h4>
                    <p className="text-gray-700 text-lg leading-relaxed mb-4">{exp.description}</p>
                  </div>

                  <div className="lg:ml-8 lg:text-right space-y-2">
                    <div className="flex items-center lg:justify-end space-x-2 text-gray-600">
                      <Calendar size={16} />
                      <span className="font-medium">{exp.period}</span>
                    </div>
                    <div className="flex items-center lg:justify-end space-x-2 text-gray-600">
                      <MapPin size={16} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Achievements */}
                <div className="mb-6">
                  <h5 className="font-semibold text-gray-900 mb-3">Key Achievements:</h5>
                  <ul className="grid md:grid-cols-2 gap-2">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-gray-700">{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <h5 className="font-semibold text-gray-900 mb-3">Technologies Used:</h5>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Experience Note */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 border border-gray-100">
          <div className="text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Continuous Learning & Development</h3>
            <p className="text-gray-700 max-w-3xl mx-auto">
            Beyond formal roles, I actively engage in research initiatives, industry collaborations, and open-source contributions. 
            I consistently invest in upskilling across Full Stack Development, Cloud Computing, AI, Blockchain, and Cybersecurity, ensuring that my solutions are innovative, secure, and scalable to meet evolving enterprise and national-level needs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
