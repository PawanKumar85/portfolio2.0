import React from "react";
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa";
import { SiGeeksforgeeks, SiLeetcode } from "react-icons/si";

interface SocialMediaProps {
  githubUsername: string;
}

const SocialMedia: React.FC<SocialMediaProps> = ({ githubUsername }) => {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-3 shadow-md w-full max-w-xs sm:max-w-xs mx-auto">
      <h3 className="text-white font-semibold mb-3 text-center text-base tracking-wide">
        Social Handles
      </h3>

      <div className="flex justify-center gap-4 text-xl">
        {/* LinkedIn */}
        <a
          href="https://www.linkedin.com/in/pawankr85/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-400 hover:text-blue-300 hover:scale-105 transition-all duration-300"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>

        {/* GitHub */}
        <a
          href={`https://github.com/${githubUsername}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-300 hover:text-white hover:scale-105 transition-all duration-300"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>

        {/* Instagram */}
        <a
          href="https://instagram.com/pawan630703"
          target="_blank"
          rel="noopener noreferrer"
          className="text-pink-400 hover:text-pink-300 hover:scale-105 transition-all duration-300"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>

        {/* GeeksForGeeks */}
        <a
          href="https://www.geeksforgeeks.org/user/pawan_kumar85440/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-green-400 hover:text-green-300 hover:scale-105 transition-all duration-300"
          aria-label="GeeksForGeeks"
        >
          <SiGeeksforgeeks />
        </a>

        {/* LeetCode */}
        <a
          href="https://leetcode.com/u/Pawan83033/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-yellow-400 hover:text-yellow-300 hover:scale-105 transition-all duration-300"
          aria-label="LeetCode"
        >
          <SiLeetcode />
        </a>
      </div>
    </div>
  );
};

export default SocialMedia;
