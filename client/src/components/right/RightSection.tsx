import React, { useState } from "react";
import WelcomeCard from "./WelcomeCard";
import ChatBotButton from "./ChatBotButton";
import ChatPopup from "./ChatPopup";

const RightSection: React.FC = () => {
    const [chatOpen, setChatOpen] = useState(false);

    return (
        <div className="lg:w-2/3 flex flex-col gap-6 relative">
            <WelcomeCard />

            {/* DESKTOP ONLY: Bottom Accent Line */}
            <div className="hidden md:flex absolute bottom-4 left-1/2 transform -translate-x-1/2">
                <div className="h-1 w-32 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full animate-pulse"></div>
            </div>

            {/* ChatBot */}
            <ChatBotButton onClick={() => setChatOpen(!chatOpen)} />

            {chatOpen && <ChatPopup onClose={() => setChatOpen(false)} />}
        </div>
    );
};

export default RightSection;
