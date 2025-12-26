import { Award, Users, Zap, Target } from "lucide-react";
import React from "react";

type Stat = {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  label: string;
  value: string;
};

const About: React.FC = () => {
  const stats: Stat[] = [
    { icon: Award, label: "Certifications", value: "8+" },
    { icon: Users, label: "Gov Collaborations", value: "2" },
    { icon: Zap, label: "Projects Delivered", value: "15+" },
    { icon: Target, label: "Years Experience", value: "3+" },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-20 bg-white text-gray-900"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="text-center mb-12 sm:mb-16">
          <h2
            id="about-heading"
            className="font-bold tracking-tight text-3xl sm:text-4xl lg:text-5xl"
          >
            About Me
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-sm sm:text-base md:text-lg lg:text-xl text-gray-600">
            Full-Stack, Cloud & DevOps Engineer focused on building scalable,
            secure, and intelligent software systems for real-world use cases.
          </p>
        </header>

        {/* Content + Stats */}
        <div className="grid gap-10 lg:gap-12 md:grid-cols-2 md:items-start">
          {/* Content */}
          <article className="space-y-6 md:space-y-7 text-gray-700">
            <p className="text-sm sm:text-base md:text-lg leading-relaxed">
              Graduated with a{" "}
              <strong>BCA in Cloud Technology &amp; Information Security</strong>{" "}
              from ITM University, Raipur (2022–2025), with advanced academic
              exposure through an <strong>MCA program</strong>. I specialize in
              building <strong>full-stack web applications</strong> and{" "}
              <strong>cloud-native solutions</strong>, along with AI-driven
              systems, blockchain implementations, and secure digital
              ecosystems.
            </p>

            <p className="text-sm sm:text-base md:text-lg leading-relaxed">
              My expertise spans <strong>Python (Django, FastAPI)</strong>,{" "}
              <strong>JavaScript/TypeScript (React, Next.js)</strong>,{" "}
              <strong>cloud platforms (AWS)</strong>,{" "}
              <strong>DevOps/DevSecOps practices</strong>,{" "}
              <strong>AI/ML implementations</strong>,{" "}
              <strong>blockchain development</strong>, and{" "}
              <strong>cybersecurity fundamentals</strong>. I have worked on{" "}
              <strong>contract-based projects</strong> with{" "}
              <strong>DevNullX Technologies</strong>, contributing to government
              initiatives for <strong>NITI Aayog</strong> and{" "}
              <strong>ISRO (NRSC)</strong>, focusing on geospatial platforms,
              cloud integrations, and AI-enabled data pipelines.
            </p>

            <p className="text-sm sm:text-base md:text-lg leading-relaxed">
              Previously, as a{" "}
              <strong>Technical Intern at SocialSeller Technologies</strong>, I
              contributed to <strong>e-commerce platforms</strong> with secure
              payment workflows and real-time order management, built{" "}
              <strong>web and mobile applications</strong> for startups, and
              integrated <strong>AI assistants</strong> and{" "}
              <strong>chatbots</strong> to enhance user engagement and automate
              customer interactions. Responsibilities included full-stack
              development, API integrations, CI/CD support, and performance
              optimization in an agile environment.
            </p>

            <p className="text-sm sm:text-base md:text-lg leading-relaxed">
              Alongside organizational roles, I have also worked as a{" "}
              <strong>freelancer</strong>, delivering end-to-end web and cloud
              solutions for independent clients, managing requirements,
              development, deployment, and post-release support.
            </p>

            {/* Key Skills */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-2xl border border-gray-100 p-4 sm:p-5">
                <h4 className="font-semibold text-gray-900 text-base sm:text-lg">
                  Technical Skills
                </h4>
                <ul className="mt-3 space-y-1.5 text-xs sm:text-sm md:text-base text-gray-600">
                  <li>• Python, Django, FastAPI</li>
                  <li>• JavaScript, TypeScript, React, Next.js</li>
                  <li>• AI/ML, Deep Learning</li>
                  <li>• Blockchain, Smart Contracts</li>
                  <li>• Cybersecurity & Secure Systems</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-gray-100 p-4 sm:p-5">
                <h4 className="font-semibold text-gray-900 text-base sm:text-lg">
                  Cloud &amp; DevOps
                </h4>
                <ul className="mt-3 space-y-1.5 text-xs sm:text-sm md:text-base text-gray-600">
                  <li>• AWS, Docker, CI/CD Pipelines</li>
                  <li>• PostgreSQL, MongoDB, MySQL</li>
                  <li>• DevSecOps & API Security</li>
                  <li>• System Design & Analytics</li>
                </ul>
              </div>
            </div>
          </article>

          {/* Stats */}
          <aside
            aria-label="Quick stats"
            className="grid grid-cols-2 gap-4 sm:gap-6"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="group rounded-2xl border border-gray-100
                           bg-gradient-to-br from-blue-50 to-purple-50
                           p-4 sm:p-6
                           outline-none focus-within:ring-2 focus-within:ring-blue-500
                           hover:shadow-md transition-shadow duration-300"
                tabIndex={0}
                role="region"
                aria-label={`${stat.label} ${stat.value}`}
              >
                <div className="flex items-center gap-2 sm:gap-3 mb-3">
                  <div
                    className="p-2 sm:p-2.5 rounded-lg
                               bg-gradient-to-r from-blue-600 to-purple-600
                               text-white"
                    aria-hidden="true"
                  >
                    <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                  </div>
                  <h3 className="font-semibold text-gray-900 text-xs sm:text-sm md:text-base">
                    {stat.label}
                  </h3>
                </div>
                <p className="text-lg sm:text-2xl md:text-3xl font-extrabold tracking-tight">
                  {stat.value}
                </p>
              </div>
            ))}
          </aside>
        </div>

        {/* Mission Statement */}
        <div
          className="mt-12 sm:mt-16 rounded-2xl p-5 sm:p-8 text-center
                     bg-gradient-to-r from-blue-600 to-purple-600
                     text-white"
          role="region"
          aria-label="Mission Statement"
        >
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 sm:mb-4">
            Mission Statement
          </h3>
          <p className="mx-auto max-w-4xl text-xs sm:text-sm md:text-base lg:text-lg text-blue-100">
            “To architect and deliver secure, scalable, and high-impact software
            solutions by combining Full-Stack Development, Cloud Computing,
            DevOps, AI, Blockchain, and Cybersecurity—driving innovation across
            enterprise and government ecosystems.”
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
