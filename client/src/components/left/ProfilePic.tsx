import React from "react";
import { Link } from "react-router-dom";
import { FaLinkedin } from "react-icons/fa";

interface ProfilePicProps {
  imageUrl: string;
  linkedInUrl: string;
  loading?: boolean;
}

const ProfilePic: React.FC<ProfilePicProps> = ({ imageUrl, linkedInUrl, loading = false }) => {
  if (loading) {
    return (
      <div className="relative mb-6">
        <div className="w-36 h-36 mx-auto rounded-full bg-white/5 backdrop-blur-xl border border-white/10 animate-pulse"></div>
        <div className="h-4 bg-white/5 rounded w-32 mx-auto mt-4 animate-pulse"></div>
      </div>
    );
  }

  return (
    <div className="relative mb-6">
      <Link
        to={linkedInUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="block"
      >
        <div className="w-36 h-36 mx-auto rounded-full bg-gradient-to-br from-blue-500/30 to-purple-500/30 p-1 backdrop-blur-xl border border-white/30 shadow-xl hover:scale-105 transition-transform duration-300">
          <img
            src={imageUrl}
            alt="Profile"
            className="w-full h-full rounded-full object-cover border-2 border-white/20"
          />
        </div>
        
        {/* LinkedIn Badge */}
        <div className="flex items-center justify-center gap-2 mt-4 text-blue-300 hover:text-blue-100 transition-colors duration-300">
          <FaLinkedin className="text-xl" />
          <span className="text-sm font-medium">Linked With LinkedIn</span>
        </div>
      </Link>
    </div>
  );
};

export default ProfilePic;