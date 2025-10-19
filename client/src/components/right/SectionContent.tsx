import React from "react";

interface SectionContentProps {
    activeNav: string;
}

const SectionContent: React.FC<SectionContentProps> = ({ activeNav }) => {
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

export default SectionContent;
