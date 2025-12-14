import React, { useState } from "react";

export default function Profile({ onBack }: { onBack: () => void }) {
  const [image, setImage] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImage(url);
    }
  };

  return (
    <div className="min-h-screen px-5 py-6 text-white">

      {/* Back Button */}
      <button
        className="mb-4 text-lg font-semibold hover:opacity-70"
        onClick={onBack}
      >
        ← Back
      </button>

      <h2 className="text-3xl font-bold mb-6">Your Profile</h2>

      {/* Profile Card */}
      <div className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/10 max-w-md mx-auto">

        {/* Profile Picture */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-32 h-32 rounded-full overflow-hidden bg-black/40 border border-white/20 mb-3">
            {image ? (
              <img src={image} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-white/60">
                No Photo
              </div>
            )}
          </div>

          <label className="px-4 py-2 bg-purple-600 rounded-lg text-sm cursor-pointer hover:bg-purple-700 transition">
            Upload Photo
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </label>
        </div>

        {/* User Info */}
        <div className="space-y-3 text-white/90">
          <div>Name: John Saffa</div>
          <div>Location: Sierra Leone</div>
          <div>Email: you@magicworld.com</div>
        </div>

      </div>
    </div>
  );
}