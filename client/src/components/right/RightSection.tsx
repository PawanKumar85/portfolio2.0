import React from "react";
import WelcomeCard from "./WelcomeCard";
import ProjectCards from "./ProjectCards";

const RightSection: React.FC = () => {
    return (
        <div className="lg:w-2/3 flex flex-col gap-6">
            <WelcomeCard />
            <ProjectCards />

            {/* Bottom Accent Line */}
            <div className="flex justify-center mt-4">
                <div className="h-1 w-32 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full animate-pulse"></div>
            </div>
        </div>
    );
};

export default RightSection;
