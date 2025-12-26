import React from 'react';
import { Code, Database, Shield, Cloud, Brain, Zap } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'AI & Machine Learning',
      icon: Brain,
      gradient: 'from-purple-600 to-pink-600',
      skills: [
        { name: 'Python', level: 75 },
        { name: 'TensorFlow', level: 60 },
        { name: 'PyTorch', level: 50 },
        { name: 'Scikit-learn', level: 50 },
        { name: 'Computer Vision', level: 50 },
        { name: 'Natural Language Processing (NLP)', level: 60 }
      ]
    },
    {
      title: 'Blockchain & Web3',
      icon: Zap,
      gradient: 'from-blue-600 to-cyan-600',
      skills: [
        { name: 'Solidity', level: 50 },
        { name: 'Smart Contracts', level: 70 },
        { name: 'Web3.js', level: 70 },
        { name: 'Decentralized Apps (DApps)', level: 70 },
        { name: 'IPFS', level: 75 },
        { name: 'Ethereum', level: 75 }
      ]
    },
    {
      title: 'Cybersecurity',
      icon: Shield,
      gradient: 'from-red-600 to-orange-600',
      skills: [
        { name: 'Ethical Hacking', level: 80 },
        { name: 'Penetration Testing', level: 75 },
        { name: 'Network Security', level: 70 },
        { name: 'Cryptography', level: 85 },
        { name: 'Security Auditing', level: 85 },
        { name: 'Incident Response', level: 85 }
      ]
    },
    {
      title: 'Full Stack Development',
      icon: Code,
      gradient: 'from-green-600 to-teal-600',
      skills: [
        { name: 'Django', level: 85 },
        { name: 'FastAPI', level: 85 },
        { name: 'React', level: 90 },
        { name: 'JavaScript', level: 90 },
        { name: 'HTML/CSS', level: 95 },
        { name: 'REST APIs', level: 90 }
      ]
    },
    {
      title: 'Database & Storage',
      icon: Database,
      gradient: 'from-indigo-600 to-purple-600',
      skills: [
        { name: 'MySQL', level: 70 },
        { name: 'MongoDB', level: 85 },
        { name: 'PostgreSQL', level: 85 },
        { name: 'Redis', level: 78 },
        { name: 'Data Modeling', level: 88 },
        { name: 'Query Optimization', level: 80 }
      ]
    },
    {
      title: 'Cloud & DevOps',
      icon: Cloud,
      gradient: 'from-yellow-600 to-orange-600',
      skills: [
        { name: 'AWS', level: 85 },
        { name: 'Docker', level: 88 },
        { name: 'CI/CD Pipelines', level: 82 },
        { name: 'Kubernetes', level: 75 },
        { name: 'Linux', level: 90 },
        { name: 'Git & Version Control', level: 95 }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Technical Expertise</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive skill set spanning AI/ML, Blockchain, Cybersecurity, and Full Stack Development,
            with hands-on experience in modern cloud-native and enterprise-grade technologies.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100"
            >
              <div className="flex items-center space-x-3 mb-6">
                <div className={`p-3 bg-gradient-to-r ${category.gradient} rounded-xl`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">{skill.name}</span>
                      <span className="text-sm text-gray-500">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`bg-gradient-to-r ${category.gradient} h-2 rounded-full`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Technical Proficiency</h3>
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-3xl font-bold text-white mb-2">6+</h4>
              <p className="text-blue-100">Technology Domains</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-white mb-2">30+</h4>
              <p className="text-blue-100">Technical Skills</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-white mb-2">3+</h4>
              <p className="text-blue-100">Years Experience</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
