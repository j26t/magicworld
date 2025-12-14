import React, { useState } from "react";

export const AvatarUpload: React.FC<{ onChange: (file: File | null) => void }> = ({ onChange }) => {
    const [preview, setPreview] = useState<string | null>(null);

    const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            const reader = new FileReader();
            reader.onload = () => setPreview(reader.result as string);
            reader.readAsDataURL(file);
        }
        onChange(file);
    };

    return (
        <div className="flex flex-col items-center gap-3">
            <div
                className="w-28 h-28 rounded-full bg-white/10 border bo rder-[#9b5cff60] overflow-hidden flex items-center justify-center cursor-pointer"
                onClick={() => document.getElementById("avatar-input")?.click()}
            >
                {preview ? (
                    <img src={preview} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                    <span className="text-white/50">Upload</span>
                )}
            </div>
            <input
                id="avatar-input"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleUpload}
            />
        </div>
    );
};