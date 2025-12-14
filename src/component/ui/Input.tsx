import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
}

export const Input: React.FC<InputProps> = ({ label, ...props }) => (
    <div className="flex flex-col gap-1">
        {label && <label className="text-white/80 text-sm font-medium">{label}</label>}
        <input
            {...props}
            className="bg-white/10 text-white rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-[#9b5cff] transition-all duration-200 placeholder-white/40"
        />
    </div>
);