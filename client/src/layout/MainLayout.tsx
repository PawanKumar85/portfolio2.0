import React, { useEffect, useState } from "react";
import githubApi from "../api/github";
import LeftSection from "../components/left/LeftSection";
import RightSection from "../components/right/RightSection";

const MainLayout: React.FC = () => {
  const [profileData, setProfileData] = useState<any>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const username = "PawanKumar85";

  // Fetch GitHub profile
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await githubApi(username);
        setProfileData(data);
      } catch (error) {
        console.error("GitHub fetch failed:", error);
      }
    };
    fetchData();
  }, []);

  // Mouse-following orb
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) =>
      setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">

      {/* Ambient Background Orbs */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      {/* Cursor-following orb */}
      <div
        className="absolute w-64 h-64 bg-gradient-to-r from-cyan-500/30 to-blue-500/30 rounded-full blur-3xl pointer-events-none transition-all duration-1000 ease-out"
        style={{ left: `${mousePos.x - 128}px`, top: `${mousePos.y - 128}px` }}
      />

      {/* Main Layout */}
      <div className="relative z-10 flex flex-col lg:flex-row gap-6 p-4 md:p-8">
        <LeftSection profileData={profileData} />
        <RightSection />
      </div>
    </div>
  );
};

export default MainLayout;
