import { Github, Linkedin, Mail, Heart, ArrowUp, ExternalLink } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: '#about', label: 'About Me' },
    { href: '#skills', label: 'Skills' },
    { href: '#timeline', label: 'Timeline' },
    { href: '#experience', label: 'Experience' },
    { href: '#education', label: 'Education' },
    { href: '#achievements', label: 'Achievements' },
    { href: '#projects', label: 'Projects' },
    { href: '#government', label: 'Government Collaborations' },
    { href: '#contact', label: 'Contact' }
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com/yourusername', label: 'GitHub Profile' },
    { icon: Linkedin, href: 'https://linkedin.com/in/yourprofile', label: 'LinkedIn Profile' },
    { icon: Mail, href: 'mailto:contact@example.com', label: 'Email Me' },
    { icon: ExternalLink, href: 'https://www.freelancer.in/u/satyamg62', label: 'Freelancer Profile' }
  ];

  return (
    <footer className="bg-gray-900 text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand & Mission */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">
              AI, Blockchain & Cloud Solutions Expert
            </h3>
            <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
              Engineering AI-powered platforms, blockchain ecosystems, and secure cloud solutions. 
              Driving India's digital growth through impactful products and government-backed innovation.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 focus:ring-2 focus:ring-blue-500 transition-colors duration-300"
                >
                  <social.icon size={20} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Quick navigation">
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-white focus:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <address className="not-italic space-y-2 text-gray-400">
              <p>Raipur, Chhattisgarh, India</p>
              <a href="mailto:satyamgupta55503@gmail.com" className="block hover:text-white">
                satyamgupta55503@gmail.com
              </a>
              <a href="tel:+916265131059" className="block hover:text-white">
                +91 62651 31059
              </a>
            </address>
            <div className="mt-4">
              <span className="inline-flex items-center space-x-2 text-green-400">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span className="text-sm">Available for opportunities</span>
              </span>
            </div>
          </div>
        </div>

        {/* Divider & Back to Top */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 text-gray-400 mb-4 md:mb-0 text-sm">
            <span>© {currentYear} Satyam Gupta Portfolio — Crafted with</span>
            <Heart size={16} className="text-red-500" aria-hidden="true" />
            <span>innovation & precision</span>
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 text-gray-400 hover:text-white focus:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors duration-300"
            aria-label="Scroll back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Government Acknowledgment */}
        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-sm text-gray-500 max-w-3xl mx-auto">
            Proud contributor to <strong>NITI Aayog</strong> and <strong>ISRO (NRSC)</strong> projects — 
            advancing Digital India & Aatmanirbhar Bharat through AI, blockchain, and geospatial technology.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
