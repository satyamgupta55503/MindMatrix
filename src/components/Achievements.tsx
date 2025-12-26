import React from "react";
import { Trophy, Star, Award, Target, Users, Zap } from "lucide-react";

const Achievements = () => {
  const achievements = [
    {
      title: "Top 10 Finalist – AWS Blogathon 2025",
      description:
        "Recognized among the Top 10 finalists at AWS Blogathon 2025 (Devpost, AWS UG India) for building a cloud-native, innovative solution evaluated by AWS experts.",
      icon: Trophy,
      gradient: "from-yellow-500 to-orange-500",
      year: "2025",
      category: "Cloud & AWS",
    },
    {
      title: "NITI Aayog – NDAP Workshop Participation",
      description:
        "Participated in the National Data & Analytics Platform (NDAP) Workshop, exploring advanced use-cases of Indian Government datasets across 50+ ministries.",
      icon: Users,
      gradient: "from-blue-500 to-purple-500",
      year: "2025",
      category: "Government",
    },
    {
      title: "ISRO (NRSC) – Geospatial Collaboration",
      description:
        "Contributed to geospatial and AI-integrated platforms through contract-based work with DevNullX Technologies, supporting projects aligned with ISRO–NRSC initiatives.",
      icon: Star,
      gradient: "from-indigo-500 to-blue-500",
      year: "2025",
      category: "Space Technology",
    },
    {
      title: "Scaler Academy – MAANG Engineer Masterclass",
      description:
        "Completed intensive training covering system design fundamentals, DSA strategies, and MAANG-level interview preparation.",
      icon: Target,
      gradient: "from-green-500 to-emerald-500",
      year: "2024",
      category: "Education",
    },
    {
      title: "Great Learning – Blockchain Foundations",
      description:
        "Built foundational smart contracts and decentralized applications (dApps) using Hardhat and Remix, gaining hands-on blockchain development experience.",
      icon: Zap,
      gradient: "from-purple-500 to-pink-500",
      year: "2024",
      category: "Blockchain",
    },
    {
      title: "Technical Internship – SocialSeller Technologies",
      description:
        "Certified for successful completion of a technical internship, contributing to AI workflows and eCommerce platforms using React and modern web frameworks.",
      icon: Award,
      gradient: "from-red-500 to-orange-500",
      year: "2024",
      category: "Professional",
    },
    {
      title: "Quectel Global – IoT Cybersecurity Webinar",
      description:
        "Attended an industry-led webinar on IoT Cybersecurity Certification, gaining insights from experts including Maxine Pollington, Yoon Seungyoul, and Larry Pesce.",
      icon: Users,
      gradient: "from-teal-500 to-cyan-500",
      year: "2025",
      category: "IoT & Security",
    },
  ];

  const stats = [
    { label: "Government Collaborations", value: "2+", icon: Trophy },
    { label: "Major Projects Delivered", value: "15+", icon: Star },
    { label: "Certifications & Programs", value: "8+", icon: Award },
    { label: "Core Technologies", value: "30+", icon: Target },
  ];

  return (
    <section id="achievements" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Achievements & Recognition
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Professional milestones, certifications, and recognitions reflecting
            hands-on expertise in cloud computing, government platforms, AI,
            blockchain, and secure systems.
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 text-center border border-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl w-fit mx-auto mb-4">
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">
                {stat.value}
              </h3>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-8 border border-gray-100 group"
            >
              <div className="flex items-start space-x-4 mb-4">
                <div
                  className={`p-3 bg-gradient-to-r ${achievement.gradient} rounded-xl group-hover:scale-110 transition-transform duration-300`}
                >
                  <achievement.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">
                      {achievement.category}
                    </span>
                    <span className="text-sm text-gray-500">
                      {achievement.year}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">
                    {achievement.title}
                  </h3>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>

        {/* Recognition Banner */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              National & Industry Recognition
            </h3>
            <p className="text-lg text-blue-100 leading-relaxed mb-6">
              Recognized through collaborations, workshops, and competitive
              programs involving leading institutions such as NITI Aayog, ISRO,
              AWS UG India, and global technology organizations.
            </p>
            <div className="flex items-center justify-center space-x-2">
              <Trophy className="w-6 h-6 text-blue-200" />
              <span className="text-blue-100 font-semibold">
                Cloud, AI & Government-Tech Contributor
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
