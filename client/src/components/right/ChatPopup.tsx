import React, { useState } from "react";
import { X } from "lucide-react";

interface ChatPopupProps {
  onClose: () => void;
}

const ChatPopup: React.FC<ChatPopupProps> = ({ onClose }) => {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    // Placeholder: Handle sending message
    alert(`You typed: ${message}`);
    setMessage("");
  };

  return (
    <div className="fixed bottom-20 right-6 w-80 h-96 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-500 text-white flex items-center justify-between p-4 rounded-t-3xl shadow-md">
        <span className="font-semibold text-sm md:text-base">Chat Support</span>
        <button onClick={onClose} className="hover:text-gray-200">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Chat Body */}
      <div className="flex-1 p-4 overflow-y-auto text-white/90 space-y-2">
        <div className="bg-white/10 backdrop-blur-md p-2 rounded-lg max-w-[80%]">
          Hello! How can I help you today?
        </div>
        {/* Example user message */}
        <div className="bg-blue-500/30 p-2 rounded-lg max-w-[80%] self-end text-white">
          Hi, I need some info.
        </div>
      </div>

      {/* Input */}
      <div className="p-3 border-t border-white/20 flex gap-2">
        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 border border-white/20 rounded-xl px-3 py-2 bg-white/10 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <button
          onClick={handleSend}
          className="bg-gradient-to-br from-blue-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 text-white px-4 py-2 rounded-xl shadow-md"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatPopup;
