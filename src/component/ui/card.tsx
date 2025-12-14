import React from "react";

export const Card: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 shadow-lg border border-white/10 hover:border-[#9b5cff60] transition-all duration-300">
            {children}
        </div>
    );
};