import React from "react";

const WelcomeCard: React.FC = () => {
  return (
    <div className="relative group backdrop-blur-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-8 md:p-10 shadow-2xl transition-all duration-500 hover:shadow-purple-500/30">
      
      {/* Shimmer effect */}
      <div className="absolute inset-0 rounded-3xl overflow-hidden">
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -translate-x-full group-hover:translate-x-full transition-all duration-1000"></div>
      </div>

      <div className="relative z-10">
        {/* Badge */}
        <div className="inline-block mb-4">
          <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-xl border border-white/20 rounded-full px-4 py-1.5 shadow-xl">
            <span className="text-blue-300 text-xs font-medium tracking-wider">
              ✨ LIQUID GLASS PORTFOLIO
            </span>
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent mb-4">
          Welcome 👋
        </h1>
        
        <p className="text-blue-100/80 text-base md:text-lg leading-relaxed">
          Explore your professional journey — showcase your{" "}
          <span className="text-blue-300 font-semibold">portfolio</span>,{" "}
          <span className="text-purple-300 font-semibold">projects</span>, and{" "}
          <span className="text-cyan-300 font-semibold">achievements</span>.
          The left section dynamically syncs with your GitHub profile to reflect your live developer identity.
        </p>
      </div>
    </div>
  );
};

export default WelcomeCard;