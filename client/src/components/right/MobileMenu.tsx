import React from "react";

interface MobileMenuProps {
    navItems: any[];
    activeNav: string;
    setActiveNav: React.Dispatch<React.SetStateAction<string>>;
    setMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ navItems, activeNav, setActiveNav, setMobileMenuOpen }) => {
    return (
        <div className="md:hidden mt-4 space-y-2 pb-2 px-6">
            {navItems.map((item) => (
                <button
                    key={item.id}
                    onClick={() => {
                        setActiveNav(item.id);
                        setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-300 ${activeNav === item.id
                            ? "bg-gradient-to-r from-blue-500/30 to-purple-500/30 text-white border border-white/20"
                            : "text-blue-100/70 hover:text-white hover:bg-white/5"
                        }`}
                >
                    {item.icon} <span>{item.label}</span>
                </button>
            ))}
        </div>
    );
};

export default MobileMenu;
