import React from "react";
import { theme } from "../theme";

export const GradientBackground: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    return (
        <div
            style={{
                background: theme.colors.background,
                minHeight: "100vh",
                fontFamily: theme.font.family,
                color: theme.colors.text,
            }}
            className="flex flex-col items-center justify-center p-6"
        >
            {children}
        </div>
    );
};