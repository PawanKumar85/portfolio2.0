import React from "react";
import ProfilePic from "./ProfilePic";
import Bio from "./Bio";
import SocialMedia from "./SocialMedia";

interface LeftSectionProps {
  profileData: any;
}

const LeftSection: React.FC<LeftSectionProps> = ({ profileData }) => {
  return (
    <div className="lg:w-1/3 flex flex-col gap-6">
      <div className="backdrop-blur-2xl bg-white/5 border border-white/20 rounded-3xl p-6 shadow-2xl transition-all duration-500 hover:shadow-blue-500/30 hover:scale-[1.02] relative group">
        {/* Shimmer Hover */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden">
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -translate-x-full group-hover:translate-x-full transition-all duration-1000"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center">
          <ProfilePic
            imageUrl={profileData?.avatar_url || "https://via.placeholder.com/150"}
            linkedInUrl="https://www.linkedin.com/in/pawankr85/"
          />
          <Bio
            text="💻 Full Stack Developer | React & Node.js | Open Source Enthusiast 🚀"
            profileData={profileData}
          />
          <div className="mt-6 w-full">
            <SocialMedia githubUsername="PawanKumar85" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeftSection;
