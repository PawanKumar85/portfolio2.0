import React from 'react';
import { Download } from 'lucide-react';
import resume from '../../assets/pdf/pawan_kumar.pdf';

const DownloadResume: React.FC = () => {
    return (
        <div className="w-full mt-4">
            <a
                href={resume}
                download
                className="group relative w-full flex items-center justify-center gap-2 px-4 py-2.5
                bg-gradient-to-r from-blue-500/20 to-purple-500/20
                backdrop-blur-xl border border-white/20
                rounded-lg shadow-md
                text-white text-sm font-medium
                hover:from-blue-500/30 hover:to-purple-500/30
                hover:border-white/30 hover:shadow-lg hover:shadow-blue-500/50
                transform hover:scale-105
                transition-all duration-300"
            >
                {/* Shimmer effect */}
                <div className="absolute inset-0 rounded-lg overflow-hidden">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -translate-x-full group-hover:translate-x-full transition-all duration-1000"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 flex items-center gap-2">
                    <Download className="w-4 h-4 group-hover:animate-bounce" />
                    <span>Download Resume</span>
                </div>
            </a>
        </div>
    );
};

export default DownloadResume;
