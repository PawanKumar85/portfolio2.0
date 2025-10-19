import React, { useState } from "react";
import { Code, Rocket } from "lucide-react";

const ProjectCards: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const projects = [
    {
      icon: <Code className="w-6 h-6" />,
      title: "Experience",
      desc: "Developed scalable React & Node.js projects with REST APIs, MongoDB, and modern architecture patterns.",
      color: "from-blue-500/20 to-cyan-500/20"
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      title: "Projects",
      desc: "Created dashboards, automation tools, and microservices using React, Node.js, Docker, and PostgreSQL.",
      color: "from-emerald-500/20 to-teal-500/20"
    }
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {projects.map((project, idx) => (
        <div
          key={idx}
          onMouseEnter={() => setHoveredCard(idx)}
          onMouseLeave={() => setHoveredCard(null)}
          className="group relative"
        >
          <div className={`
            relative p-6 rounded-3xl
            bg-gradient-to-br ${project.color}
            backdrop-blur-2xl border border-white/20
            shadow-2xl
            transform transition-all duration-500 ease-out
            ${hoveredCard === idx ? 'scale-105 shadow-blue-500/50' : ''}
          `}>
            
            {/* Shimmer effect */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden">
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -translate-x-full group-hover:translate-x-full transition-all duration-1000"></div>
            </div>

            {/* Content */}
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-xl bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center mb-4 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                <div className="text-white">
                  {project.icon}
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-3">
                {project.title}
              </h3>
              
              <p className="text-blue-100/70 leading-relaxed text-sm">
                {project.desc}
              </p>
            </div>

            {/* Floating dots decoration */}
            <div className="absolute top-4 right-4 flex gap-2">
              <div className="w-2 h-2 rounded-full bg-white/40 animate-pulse"></div>
              <div className="w-2 h-2 rounded-full bg-white/30 animate-pulse" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 rounded-full bg-white/20 animate-pulse" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectCards;