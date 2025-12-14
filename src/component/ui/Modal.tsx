import React from "react";
import { Card } from "./Card";

export const Modal: React.FC<{
    open: boolean;
    onClose: () => void;
    children: React.ReactNode;
}> = ({ open, onClose, children }) => {
    if (!open) return null;
    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="absolute inset-0" onClick={onClose}></div>
            <Card>{children}</Card>
        </div>
    );
};