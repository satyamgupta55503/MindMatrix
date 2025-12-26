import { ChevronDown, Code, Shield, Brain, Cloud } from 'lucide-react';

const Hero = () => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 overflow-hidden pt-20 sm:pt-28">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-1/4 left-1/4 w-56 sm:w-80 lg:w-96 h-56 sm:h-80 lg:h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-56 sm:w-80 lg:w-96 h-56 sm:h-80 lg:h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-6 sm:space-y-8">
          {/* Heading */}
          <h1 className="text-2xl sm:text-4xl lg:text-7xl font-bold text-white leading-snug sm:leading-tight break-words">
            <span className="block">AI, Blockchain &</span>
            <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Cloud Computing With DevSecOps Expertise
            </span>
          </h1>

          {/* Paragraph */}
          <p className="text-sm sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-2">
            Blending the power of artificial intelligence, blockchain, and cloud computing with the precision of DevSecOps, I craft secure, scalable, and intelligent digital ecosystems. My expertise spans full-stack development, cloud-native architecture, and advanced automation — ensuring future-ready solutions that are resilient, high-performance, and innovation-driven.
          </p>

          {/* Icons */}
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8 py-4 sm:py-8">
            {[
              { icon: Brain, label: "AI/ML", color: "text-blue-400" },
              { icon: Code, label: "Blockchain", color: "text-purple-400" },
              { icon: Shield, label: "Cybersecurity", color: "text-green-400" },
              { icon: Cloud, label: "Cloud Tech", color: "text-cyan-400" },
            ].map(({ icon: Icon, label, color }, idx) => (
              <div key={idx} className="flex flex-col items-center space-y-2 group">
                <div className="p-3 sm:p-4 bg-white/10 rounded-full backdrop-blur-sm group-hover:bg-white/20 transition-all duration-300">
                  <Icon className={`w-5 h-5 sm:w-8 sm:h-8 ${color}`} />
                </div>
                <span className="text-xs sm:text-sm text-gray-300">{label}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={scrollToAbout}
              className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Explore My Work
            </button>
            <a 
              href="#contact"
              className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
            >
              Get In Touch
            </a>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 sm:px-6 py-2 sm:py-3 border border-white/20">
            <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-xs sm:text-sm text-gray-300">
              “Government Collaborator — NITI Aayog • ISRO (via DevNullX Technologies)”
            </span>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button onClick={scrollToAbout} className="text-white/70 hover:text-white transition-colors duration-300">
            <ChevronDown size={28} className="sm:w-8 sm:h-8" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
