import React from "react";
import { Home, Briefcase, Code, Sprout, UserRound } from "lucide-react";

interface NavbarProps {
    activeNav: string;
    setActiveNav: React.Dispatch<React.SetStateAction<string>>;
    mobileMenuOpen: boolean;
    setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const navItems = [
    { id: "home", label: "Home", icon: <Home className="w-4 h-4" /> },
    { id: "skills", label: "Skills", icon: <Sprout className="w-4 h-4" /> },
    { id: "experience", label: "Experience", icon: <Briefcase className="w-4 h-4" /> },
    { id: "projects", label: "Projects", icon: <Code className="w-4 h-4" /> },
    { id: "about", label: "About", icon: <UserRound className="w-4 h-4" /> },
];

const Navbar: React.FC<NavbarProps> = ({ activeNav, setActiveNav }) => {
    return (
        <nav className="relative z-20 border-b border-white/10 bg-white/5 backdrop-blur-xl">
            <div className="px-6 py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                        <span className="text-white font-bold text-sm">PK</span>
                    </div>
                    <span className="text-white font-semibold text-lg hidden sm:block">Portfolio</span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-2">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveNav(item.id)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all duration-300 ${activeNav === item.id
                                ? "bg-gradient-to-r from-blue-500/30 to-purple-500/30 text-white border border-white/20 shadow-lg"
                                : "text-blue-100/70 hover:text-white hover:bg-white/5"
                                }`}
                        >
                            {item.icon} <span>{item.label}</span>
                        </button>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;