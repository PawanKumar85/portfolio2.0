import React, { useState } from "react";
import { Home, Briefcase, Code, Mail, Menu, X, Sprout, UserRound } from "lucide-react";

const WelcomeCard: React.FC = () => {
  const [activeNav, setActiveNav] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home", icon: <Home className="w-4 h-4" /> },
    { id: "skills", label: "Skills", icon: <Sprout className="w-4 h-4" /> },
    { id: "experience", label: "Experience", icon: <Briefcase className="w-4 h-4" /> },
    { id: "projects", label: "Projects", icon: <Code className="w-4 h-4" /> },
    { id: "about", label: "About", icon: <UserRound className="w-4 h-4" /> },
  ];

  // Content for each section
  const renderContent = () => {
    switch (activeNav) {
      case "home":
        return (
          <div className="space-y-4">
            <div className="inline-block">
              <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-xl border border-white/20 rounded-full px-4 py-1.5 shadow-xl">
                <span className="text-blue-300 text-xs font-medium tracking-wider">
                  ✨ LIQUID GLASS PORTFOLIO
                </span>
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              Welcome 👋
            </h1>

            <p className="text-blue-100/80 text-base md:text-lg leading-relaxed">
              Explore your professional journey — showcase your{" "}
              <span className="text-blue-300 font-semibold">portfolio</span>,{" "}
              <span className="text-purple-300 font-semibold">projects</span>, and{" "}
              <span className="text-cyan-300 font-semibold">achievements</span>.
              The left section dynamically syncs with your GitHub profile to reflect your live developer identity.
            </p>
          </div>
        );

      case "skills":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              Skills & Technologies 🚀
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { name: "React", level: "Advanced" },
                { name: "Node.js", level: "Advanced" },
                { name: "TypeScript", level: "Intermediate" },
                { name: "MongoDB", level: "Advanced" },
                { name: "PostgreSQL", level: "Intermediate" },
                { name: "Docker", level: "Intermediate" },
                { name: "REST APIs", level: "Advanced" },
                { name: "Git", level: "Advanced" },
                { name: "Tailwind CSS", level: "Advanced" },
              ].map((skill, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:bg-white/10 transition-all duration-300 hover:scale-105"
                >
                  <h3 className="text-white font-semibold text-sm mb-1">{skill.name}</h3>
                  <p className="text-blue-200/60 text-xs">{skill.level}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case "experience":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              Work Experience 💼
            </h2>

            <div className="space-y-4">
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-white">Full Stack Developer</h3>
                  <span className="text-blue-300 text-sm">2022 - Present</span>
                </div>
                <p className="text-blue-200/60 text-sm mb-2">Company Name</p>
                <p className="text-blue-100/80 text-sm leading-relaxed">
                  Developed scalable React & Node.js projects with REST APIs, MongoDB, and modern architecture patterns.
                  Built responsive web applications and optimized performance.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-white">Junior Developer</h3>
                  <span className="text-blue-300 text-sm">2020 - 2022</span>
                </div>
                <p className="text-blue-200/60 text-sm mb-2">Previous Company</p>
                <p className="text-blue-100/80 text-sm leading-relaxed">
                  Started career building frontend applications with React. Collaborated with teams on various projects
                  and learned modern web development practices.
                </p>
              </div>
            </div>
          </div>
        );

      case "projects":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              Featured Projects 🎨
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  title: "E-Commerce Dashboard",
                  tech: "React, Node.js, MongoDB",
                  desc: "Full-stack dashboard with analytics and inventory management",
                },
                {
                  title: "Task Automation Tool",
                  tech: "Python, Docker, PostgreSQL",
                  desc: "Automated workflow tool for team collaboration",
                },
                {
                  title: "Real-time Chat App",
                  tech: "Socket.io, Express, React",
                  desc: "WebSocket-based chat application with real-time messaging",
                },
                {
                  title: "Portfolio Website",
                  tech: "React, TypeScript, Tailwind",
                  desc: "Modern portfolio with liquid glass UI design",
                },
              ].map((project, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 hover:bg-white/10 transition-all duration-300 hover:scale-105"
                >
                  <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
                  <p className="text-blue-300 text-xs mb-3 font-medium">{project.tech}</p>
                  <p className="text-blue-100/70 text-sm leading-relaxed">{project.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case "about":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              About Me 👨‍💻
            </h2>

            <div className="space-y-4">
              <p className="text-blue-100/80 text-base md:text-lg leading-relaxed">
                Hi! I'm <span className="text-white font-semibold">Pawan Kumar</span>, a passionate Full Stack Developer
                specializing in building modern web applications with React and Node.js.
              </p>

              <p className="text-blue-100/80 text-base leading-relaxed">
                I love creating intuitive user interfaces and scalable backend systems. With experience in both frontend
                and backend technologies, I enjoy solving complex problems and learning new technologies.
              </p>

              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 space-y-3">
                <h3 className="text-white font-semibold text-lg mb-3">Quick Facts</h3>
                <div className="space-y-2 text-sm">
                  <p className="text-blue-100/80">📍 Based in Noida, Uttar Pradesh, India</p>
                  <p className="text-blue-100/80">🎓 Computer Science Background</p>
                  <p className="text-blue-100/80">💼 Open to collaboration and opportunities</p>
                  <p className="text-blue-100/80">🌟 Open Source Enthusiast</p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="relative group backdrop-blur-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl shadow-2xl transition-all duration-500 hover:shadow-purple-500/30 overflow-hidden">

      {/* Shimmer effect */}
      <div className="absolute inset-0 rounded-3xl overflow-hidden">
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -translate-x-full group-hover:translate-x-full transition-all duration-1000"></div>
      </div>

      {/* Navigation Bar */}
      <nav className="relative z-20 border-b border-white/10 bg-white/5 backdrop-blur-xl">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo/Brand */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                <span className="text-white font-bold text-sm">PK</span>
              </div>
              <span className="text-white font-semibold text-lg hidden sm:block">Portfolio</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveNav(item.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-xl
                    font-medium text-sm transition-all duration-300
                    ${activeNav === item.id
                      ? 'bg-gradient-to-r from-blue-500/30 to-purple-500/30 text-white border border-white/20 shadow-lg'
                      : 'text-blue-100/70 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 space-y-2 pb-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveNav(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl
                    font-medium text-sm transition-all duration-300
                    ${activeNav === item.id
                      ? 'bg-gradient-to-r from-blue-500/30 to-purple-500/30 text-white border border-white/20'
                      : 'text-blue-100/70 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Dynamic Content Section */}
      <div className="relative z-10 p-8 md:p-10">
        {renderContent()}
      </div>
    </div>
  );
};

export default WelcomeCard;