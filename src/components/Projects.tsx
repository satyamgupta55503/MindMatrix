import { ExternalLink, Github, Calendar, Zap, Shield, Brain } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'NeuroChain-X (AI + Blockchain)',
      organization: 'Self-Initiated',
      year: '2025 – Present',
      category: 'AI & Blockchain',
      description:
        'A decentralized platform that merges Artificial Intelligence with Blockchain for secure automation, on-chain decisioning, and verifiable data integrity.',
      features: [
        'AI-driven decision pipelines',
        'Smart contract automation',
        'Decentralized governance',
        'Cross-chain interoperability',
        'Model deployment & inference',
        'Secure data sharing (IPFS)'
      ],
      technologies: ['Python', 'Solidity', 'TensorFlow', 'Web3', 'Smart Contracts', 'IPFS'],
      icon: Zap,
      gradient: 'from-purple-600 to-pink-600',
      liveLink: 'https://neurochain-x.vercel.app/',
      githubLink: 'https://github.com/satyamgupta55503/Neurochain-X'
    },
    {
      title: 'Vehicle Tracking System Software',
      organization: 'DevNullX Technologies',
      year: '2024',
      category: 'IoT & Geospatial Analytics',
      description:
        'Developed a real-time vehicle tracking system using Kafka, WebSocket, and PostGIS for live location monitoring and route optimization, improving logistics efficiency through scalable geospatial data processing.',
      features: [
        'Real-time GPS location updates',
        'Kafka-based data streaming',
        'WebSocket live tracking',
        'Geospatial queries with PostGIS',
        'Route optimization algorithms',
        'Scalable backend architecture'
      ],
      technologies: ['Kafka', 'WebSocket', 'PostGIS', 'Python', 'Docker', 'PostgreSQL'],
      icon: Zap,
      gradient: 'from-green-600 to-teal-600',
      liveLink: '',
      githubLink: ''
    },
    {
      title: 'Real-Time Voice Interface for Rasa AI Chatbot',
      organization: 'Freelance Project',
      year: '2024',
      category: 'AI & Voice Technology',
      description:
        'Built a real-time voice gateway for Rasa AI using WebRTC, Twilio, and Docker, integrating Whisper, ElevenLabs, and Google Cloud for ASR/TTS in production-ready deployments.',
      features: [
        'WebRTC-based low-latency audio streaming',
        'Twilio telephony integration',
        'ASR with OpenAI Whisper',
        'TTS with ElevenLabs & Google Cloud',
        'Dockerized production setup',
        'Real-time conversational AI pipeline'
      ],
      technologies: ['WebRTC', 'Twilio', 'Whisper', 'ElevenLabs', 'Google Cloud', 'Docker', 'Python'],
      icon: Zap,
      gradient: 'from-orange-600 to-red-600',
      liveLink: '',
      githubLink: ''
    },
    {
      title: 'Machineo Mart (AI E-commerce)',
      organization: 'Self-Initiated',
      year: '2025',
      category: 'E-commerce & AI',
      description:
        'Modern e-commerce app with AI recommendations, secure checkout, and an optimized product catalog for performance and conversion.',
      features: [
        'AI product recommendations',
        'Order & inventory management',
        'Secure payments integration',
        'Analytics & insights',
        'Responsive, accessible UI',
        'SEO-ready product pages'
      ],
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'AI/ML'],
      icon: Zap,
      gradient: 'from-blue-600 to-indigo-600',
      liveLink: 'https://machineo-mart.vercel.app/',
      githubLink: 'https://github.com/satyamgupta55503/machineo-mart2'
    },
    {
      title: 'Fake Product ID System',
      organization: 'Self-Initiated',
      year: '2024',
      category: 'Blockchain & Security',
      description:
        'Blockchain-based product authenticity verification to combat counterfeiting across supply chains using immutable ledgers and QR validation.',
      features: [
        'On-chain authenticity records',
        'QR code verification flow',
        'Fraud detection alerts',
        'Business-friendly integration',
        'Auditable transaction history',
        'Immutable provenance data'
      ],
      technologies: ['Solidity', 'Web3', 'React', 'Node.js', 'Blockchain'],
      icon: Shield,
      gradient: 'from-green-600 to-emerald-600',
      liveLink: 'https://fake-product-id-system.vercel.app/',
      githubLink: 'https://github.com/satyamgupta55503/fake-product-id-system'
    },
    {
      title: 'Web3 Blockchain Lottery DApp',
      organization: 'Self-Initiated',
      year: '2024',
      category: 'Web3 & Smart Contracts',
      description:
        'Provably fair decentralized lottery with smart contracts, wallet integration, and transparent on-chain result verification.',
      features: [
        'Smart contract-based draws',
        'Verifiable fairness',
        'MetaMask wallet integration',
        'Real-time winner updates',
        'Secure payouts',
        'Decentralized hosting'
      ],
      technologies: ['Solidity', 'Web3', 'React', 'MetaMask'],
      icon: Zap,
      gradient: 'from-yellow-500 to-orange-500',
      liveLink: 'https://web3-blockchain-lottery-d-app.vercel.app/',
      githubLink: 'https://github.com/satyamgupta55503/Web3-Blockchain-Lottery-DApp'
    },
    {
      title: 'Healthcare Platform',
      organization: 'Self-Initiated',
      year: '2024',
      category: 'Healthcare & AI',
      description:
        'End-to-end healthcare management with AI-based scheduling, patient record management, and secure data handling.',
      features: [
        'AI appointment scheduling',
        'Patient EMR management',
        'Doctor–patient portal',
        'Health data analytics',
        'Encrypted storage & access',
        'Mobile-first responsive UI'
      ],
      technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'AI/ML'],
      icon: Brain,
      gradient: 'from-teal-600 to-cyan-600',
      liveLink: 'https://healthcareplatform.vercel.app/',
      githubLink: 'https://github.com/satyamgupta55503/healthcareplatform'
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            AI, Blockchain, Web3, and secure full-stack products built with performance, scalability, and real-world impact in mind.
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <article
              key={index}
              className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              <div className="p-8 lg:p-12">
                <div className="grid lg:grid-cols-2 gap-8 items-start">
                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 bg-gradient-to-r ${project.gradient} rounded-xl`}>
                        <project.icon className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center flex-wrap gap-3 mb-2">
                          <h3 className="text-2xl font-bold text-gray-900">
                            {project.title}
                          </h3>
                          <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                            {project.category}
                          </span>
                        </div>
                        <p className="text-lg font-semibold text-blue-600 mb-2">
                          {project.organization}
                        </p>
                        <div className="flex items-center space-x-2 text-gray-600">
                          <Calendar size={16} />
                          <span className="font-medium">{project.year}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-700 text-lg leading-relaxed">
                      {project.description}
                    </p>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h4 className="font-semibold text-gray-900 text-lg">Key Features</h4>
                    <ul className="space-y-3">
                      {project.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-4 pt-4">
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700"
                        >
                          <ExternalLink size={16} />
                          <span>Live Demo</span>
                        </a>
                      )}
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                        >
                          <Github size={16} />
                          <span>Source Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
