import React from 'react';
import { Download } from 'lucide-react';

const DownloadResume: React.FC = () => {
    return (
        <div className="w-full mt-6">
            <a
                href="https://drive.google.com/file/d/1ZVo4A-2DLMyuDoDpRRjRxCzBAV-rfHkS/view?usp=drivesdk" // file inside public folder
                download
                className="group relative w-full flex items-center justify-center gap-3 px-6 py-3.5
                bg-gradient-to-r from-blue-500/20 to-purple-500/20
                backdrop-blur-xl border border-white/20
                rounded-xl shadow-xl
                text-white font-medium
                hover:from-blue-500/30 hover:to-purple-500/30
                hover:border-white/30 hover:shadow-2xl hover:shadow-blue-500/50
                transform hover:scale-105
                transition-all duration-300"
            >
                {/* Shimmer effect */}
                <div className="absolute inset-0 rounded-xl overflow-hidden">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -translate-x-full group-hover:translate-x-full transition-all duration-1000"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 flex items-center gap-3">
                    <Download className="w-5 h-5 group-hover:animate-bounce" />
                    <span>Download Resume</span>
                </div>
            </a>
        </div>
    );
};

export default DownloadResume;
