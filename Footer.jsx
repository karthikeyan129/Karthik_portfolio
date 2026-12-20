import React from 'react';

const Footer = () => {
    return (
        <div className="w-full bg-dark text-textSecondary py-8 text-center relative z-10 overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-neon/50 to-transparent"></div>
            <p className="text-sm font-display tracking-widest">
                © {new Date().getFullYear()} T. KARTHIKEYAN. <span className="text-neon">SECURED</span>.
            </p>
            <p className="text-xs mt-2 opacity-30 font-mono">
                System Status: ONLINE
            </p>
        </div>
    );
};

export default Footer;
