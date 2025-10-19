import React from "react";
import { Headphones } from "lucide-react";

interface ChatBotButtonProps {
  onClick: () => void;
}

const ChatBotButton: React.FC<ChatBotButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 text-white flex items-center justify-center shadow-lg z-50"
    >
      <Headphones className="w-6 h-6" />
    </button>
  );
};

export default ChatBotButton;
