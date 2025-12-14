import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "food" | "items" | "services";
}

export const Button: React.FC<ButtonProps> = ({
    variant = "primary",
    children,
    ...props
}) => {
    const base =
        "px-5 py-2.5 rounded-2xl font-semibold transition-all duration-300 shadow-md active:scale-95";

    let styles = "";

    switch (variant) {
        case "primary":
            styles =
                "bg-gradient-to-r from-[#9b5cff] to-[#00ffe0] text-white hover:opacity-90 shadow-[0_0_12px_#9b5cff80]";
            break;

        case "secondary":
            styles = "bg-white/10 text-white hover:bg-white/20";
            break;

        case "food":
            styles = "bg-[#ff7f50] text-white hover:bg-[#ff956e]";
            break;

        case "items":
            styles = "bg-[#1e90ff] text-white hover:bg-[#4aa4ff]";
            break;

        case "services":
            styles = "bg-[#32cd32] text-white hover:bg-[#55e655]";
            break;

        default:
            styles = "";
    }

    return (
        <button className={`${base} ${styles}`} {...props}>
            {children}
        </button >
    );
};