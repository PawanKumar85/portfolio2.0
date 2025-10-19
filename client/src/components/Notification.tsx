import React, { useEffect } from "react";

interface NotificationProps {
    message: string;
    type?: "info" | "success" | "error";
    duration?: number;
    onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({
    message,
    type = "info",
    duration = 3000,
    onClose,
}) => {
    useEffect(() => {
        const timer = setTimeout(onClose, duration);
        return () => clearTimeout(timer);
    }, [duration, onClose]);

    // Glassmorphic / Portfolio theme colors
    const bgColor =
        type === "success"
            ? "from-green-500/30 to-green-500/10"
            : type === "error"
                ? "from-red-500/30 to-red-500/10"
                : "from-blue-500/30 to-purple-500/10";

    return (
        <>
            <div
                className={`fixed top-6 right-6 px-4 py-3 text-white/90 rounded-2xl shadow-2xl backdrop-blur-2xl border border-white/20 z-50 bg-gradient-to-br ${bgColor} animate-slide-right-to-left`}
            >
                {message}
            </div>

            <style>{`
                @keyframes slide-right-to-left {
                    0% {
                        transform: translateX(100%);
                        opacity: 0;
                    }
                    20% {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    80% {
                        transform: translateX(0);
                        opacity: 1;
                    }
                    100% {
                        transform: translateX(0);
                        opacity: 0;
                    }
                }

                .animate-slide-right-to-left {
                    animation: slide-right-to-left ${duration}ms ease-in-out forwards;
                }
            `}</style>
        </>
    );
};

export default Notification;
