import React, { useState, useRef } from "react";
import Navbar from "./Navbar";
import SectionContent from "./SectionContent";
import ShimmerEffect from "./ShimmerEffect";

const WelcomeCard: React.FC = () => {
  const [activeNav, setActiveNav] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Swipe detection refs
  const touchStartY = useRef<number | null>(null);
  const touchEndY = useRef<number | null>(null);

  // Navigation order (LOOPING!)
  const navItems = ["home", "skills", "experience", "projects", "about"];
  const currentIndex = navItems.indexOf(activeNav);

  // Handle touch start (MOBILE ONLY)
  const handleTouchStart = (e: React.TouchEvent) => {
    if (window.innerWidth >= 768) return; // Desktop/Tablet: No swipe
    touchStartY.current = e.touches[0].clientY;
  };

  // Handle touch end (MOBILE ONLY)
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (window.innerWidth >= 768) return; // Desktop/Tablet: No swipe
    
    touchEndY.current = e.changedTouches[0].clientY;
    handleSwipe();
  };

  // LOOPING SWIPE (NO NOTIFICATIONS!)
  const handleSwipe = () => {
    if (touchStartY.current === null || touchEndY.current === null) return;
    
    const swipeDistance = touchStartY.current - touchEndY.current;
    const minSwipeDistance = 50;
    
    if (Math.abs(swipeDistance) > minSwipeDistance) {
      if (swipeDistance > 0) {
        // Swipe UP = Next (LOOP!)
        setActiveNav(navItems[(currentIndex + 1) % navItems.length]);
      } else {
        // Swipe DOWN = Previous (LOOP!)
        setActiveNav(navItems[(currentIndex - 1 + navItems.length) % navItems.length]);
      }
    }
    
    // Reset
    touchStartY.current = null;
    touchEndY.current = null;
  };

  return (
    <div 
      className="relative group backdrop-blur-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl shadow-2xl transition-all duration-500 hover:shadow-purple-500/30 overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <ShimmerEffect />
      
      <Navbar
        activeNav={activeNav}
        setActiveNav={setActiveNav}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
      />

      <div className="relative z-10 p-8 md:p-10">
        <SectionContent activeNav={activeNav} />
      </div>

      {/* MOBILE: Scroll Indicators (Dots) */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-30 flex gap-1 md:hidden">
        {navItems.map((item) => (
          <div
            key={item}
            className={`h-2 w-2 rounded-full transition-all duration-300 ${
              activeNav === item 
                ? "bg-white scale-125" 
                : "bg-white/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default WelcomeCard;