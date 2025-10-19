import React from "react";
import { Sparkles } from "lucide-react";
import DownloadResume from "./DownloadResume";

interface BioProps {
  text: string;
  profileData?: {
    email?: string;
    followers?: number;
    location?: string;
  };
}

const Bio: React.FC<BioProps> = ({ text, profileData }) => {
  return (
    <div className="w-full">
      {/* Bio text */}
      <div className="text-center mb-6">
        <p className="text-blue-100/80 text-sm leading-relaxed">
          {text}
        </p>
      </div>

      {/* Personal Info Card */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 shadow-xl">
        <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-blue-400" />
          Personal Info
        </h3>
        <ul className="text-blue-100/70 text-sm space-y-2">
          <li className="flex justify-between">
            <span className="text-blue-200/60">Email:</span>
            <span className="text-white text-xs sm:text-sm">
              {profileData?.email || "pawan630703@gmail.com"}
            </span>
          </li>
          <li className="flex justify-between">
            <span className="text-blue-200/60">Followers:</span>
            <span className="text-white">
              {profileData?.followers || "N/A"}
            </span>
          </li>
          <li className="flex justify-between">
            <span className="text-blue-200/60">Location:</span>
            <span className="text-white">
              {profileData?.location || "Noida, UP"}
            </span>
          </li>
        </ul>
      </div>

      {/* Download Resume */}
      <div className="mt-6">
        <DownloadResume />
      </div>
    </div>
  );
};

export default Bio;