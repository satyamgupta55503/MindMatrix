import { GraduationCap, Award, Calendar } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'BCA (Cloud Technology & Information Security)',
      institution: 'ITM University, Raipur',
      period: '2022 - 2025',
      status: 'Completed',
      description:
        'Specialized in advanced computing technologies, focusing on AI/ML, blockchain, cloud computing, cybersecurity, and system security.',
      highlights: [
        'AI/ML and Deep Learning specialization',
        'Blockchain and Smart Contract Development',
        'Cloud Computing and DevOps practices',
        'Cybersecurity and Ethical Hacking',
        'Computer Networks and System Security'
      ]
    },
    {
  degree: 'MCA (Master of Computer Applications)',
  institution: 'Shri Rawatpura Sarkar University, Raipur',
  period: '2025 - Present',
  status: 'Pursuing',
  description:
    'Advanced postgraduate program focused on scalable software systems, cloud-native architecture, DevOps/DevSecOps, AI-driven applications, and secure enterprise development.',
  highlights: [
    'Advanced Full-Stack Development (MERN, Next.js, TypeScript)',
    'Cloud Architecture & DevOps (AWS, Docker, CI/CD)',
    'DevSecOps Practices (IAM, API Security, Secure Pipelines)',
    'AI/ML, Big Data & Intelligent Systems',
    'Database Systems, System Design & Software Engineering'
  ]
}
,
{
  degree: 'MA (English Literature)',
  institution: '—',
  period: '2023 - 2025',
  status: 'Completed',
  description:
    'Postgraduate study focused on advanced literary analysis, critical theory, linguistics, and academic writing, with strong emphasis on communication, research, and interpretative skills.',
  highlights: [
    'British, American & World Literature',
    'Literary Theory & Criticism',
    'Linguistics & Language Studies',
    'Research Methodology & Academic Writing',
    'Critical Thinking & Analytical Skills'
  ]
}
,
    {
      degree: 'Bachelor of Science (B.Sc.) – Computer Science',
      institution: 'Sant Gahira Guru University, Ambikapur',
      period: '2020 - 2023',
      status: 'Completed',
      description:
        'Built a strong foundation in computer science, mathematics, and data analysis with an emphasis on research, problem-solving, and analytical skills.',
      highlights: [
        'Computer Science fundamentals',
        'Advanced Mathematics',
        'Data Analysis and Statistics',
        'Problem-solving methodologies',
        'Research and analytical skills'
      ]
    },
    {
      degree: 'Class XII (CG Board) – Science Stream (Biology)',
      institution: 'Saraswati Shishu Mandir, Sarbhoka',
      period: '2020',
      status: 'Completed',
      description:
        'Completed senior secondary education with a focus on Biology, Chemistry, Physics, and Computer Science, developing strong analytical and technical aptitude.',
      highlights: [
        'Subjects: Biology, Chemistry, Physics, English, Hindi, Computer Science',
        'Strong analytical foundation',
        'Technical aptitude development',
        'Academic excellence'
      ]
    }
  ];

  const certifications = [
    {
      title: 'MAANG Engineer Masterclass',
      issuer: 'Scaler Academy',
      year: '2025',
      description:
        'Covered system design, DSA strategies, and MAANG interview preparation.',
      link: 'https://drive.google.com/file/d/17W_30N9tnhRQVgQvWa4iiE5eV3K9a7ui/view?usp=drive_link'
    },
    {
      title: 'Blockchain Foundations',
      issuer: 'Great Learning',
      year: '2025',
      description:
        'Learned smart contracts, dApps, and Ethereum development using JavaScript, Python, Hardhat, and Remix IDE.',
      link: 'https://www.mygreatlearning.com/certificate/SJRTLZSB'
    },
    {
      title: 'Technical Intern Certification',
      issuer: 'SocialSeller',
      year: '2024',
      description:
        'Worked on AI Bots workflows & eCommerce UI using React and modern frameworks.',
      link: 'https://drive.google.com/file/d/1vfDrkX-LGkfIBXH3SEpTNcYPYWjEGCeR/view'
    },
    {
      title: 'Data Science Foundations',
      issuer: 'Great Learning',
      year: '2024',
      description:
        'Developed foundational knowledge in data science, machine learning, and statistical analysis.'
    },
    {
      title: 'CTF Cybersecurity Certification',
      issuer: 'ITM University',
      year: '2024',
      description:
        'Certified through Capture The Flag (CTF) competitions, showcasing expertise in cybersecurity and ethical hacking.'
    },
    {
      title: 'Web Designing',
      issuer: 'Skill India',
      year: '2024',
      description:
        'Certification covering UI/UX principles, responsive design, and user experience optimization.'
    },
    {
      title: 'Blockchain Basics',
      issuer: 'Great Learning',
      year: '2024',
      description:
        'Introduction to blockchain technology, smart contracts, and decentralized applications.'
    },
    {
      title: 'Software Engineer Certification',
      issuer: 'ITM University',
      year: '2023',
      description:
        'Proficient in Python, Django, FastAPI, database management (MySQL, MongoDB), DevOps (Docker, CI/CD, AWS), and AI/ML.'
    },
    {
      title: 'Introduction to Information Security',
      issuer: 'Great Learning',
      year: '2023',
      description:
        'Covered principles of information security, encryption, and data protection strategies.'
    },
    {
      title: 'Excel Certification',
      issuer: 'Great Learning',
      year: '2023',
      description:
        'Advanced data analysis and visualization using Microsoft Excel.'
    }
  ];

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Education & Certifications</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A strong academic foundation combined with industry-recognized certifications in
            cutting-edge technologies.
          </p>
        </div>

        {/* Education */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
            <GraduationCap className="w-6 h-6 mr-3 text-blue-600" />
            Academic Background
          </h3>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-8 border border-gray-100 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-xl font-bold text-gray-900">{edu.degree}</h4>
                      <span
                        className={`px-3 py-1 text-sm font-medium rounded-full ${
                          edu.status === 'Current'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {edu.status}
                      </span>
                    </div>
                    <h5 className="text-lg font-semibold text-blue-600 mb-3">{edu.institution}</h5>
                    <p className="text-gray-700 leading-relaxed mb-4">{edu.description}</p>
                  </div>

                  <div className="lg:ml-8 lg:text-right">
                    <div className="flex items-center lg:justify-end space-x-2 text-gray-600">
                      <Calendar size={16} />
                      <span className="font-medium">{edu.period}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h6 className="font-semibold text-gray-900 mb-3">Key Focus Areas:</h6>
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2">
                    {edu.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        <span className="text-gray-700 text-sm">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center">
            <Award className="w-6 h-6 mr-3 text-purple-600" />
            Professional Certifications
          </h3>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-500">{cert.year}</span>
                </div>

                <h4 className="text-lg font-bold text-gray-900 mb-2">{cert.title}</h4>
                <p className="text-blue-600 font-semibold mb-3">{cert.issuer}</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {cert.description}{' '}
                  {cert.link && (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      View Certificate
                    </a>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <h4 className="text-3xl font-bold text-white mb-2">{certifications.length}+</h4>
              <p className="text-blue-100">Professional Certifications</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-white mb-2">3+</h4>
              <p className="text-blue-100">Years of Learning</p>
            </div>
            <div>
              <h4 className="text-3xl font-bold text-white mb-2">5+</h4>
              <p className="text-blue-100">Technology Domains</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
