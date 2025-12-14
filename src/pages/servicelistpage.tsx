"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

// ICONS (Lucide)
import { Search, Filter, Wrench, Stethoscope, CarFront, Home, BookOpen } from "lucide-react";

interface Service {
    id: string;
    title: string;
    category: string;
    image_url?: string;
    price?: number;
    location?: string;
}

export default function ServicesList({ services }: { services: Service[] }) {
    const router = useRouter();
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("all");

    // 🌟 CATEGORY LIST
    const categories = [
        { id: "all", label: "All", icon: Home },
        { id: "home", label: "Home Repair", icon: Wrench },
        { id: "health", label: "Healthcare", icon: Stethoscope },
        { id: "transport", label: "Transport", icon: CarFront },
        { id: "education", label: "Education", icon: BookOpen },
    ];

    // 🔍 FILTERED RESULTS (Search + Category)
    const filtered = services.filter((service) => {
        const matchQuery = service.title.toLowerCase().includes(query.toLowerCase());
        const matchCategory = category === "all" || service.category === category;
        return matchQuery && matchCategory;
    });

    return (
        <div className="min-h-screen p-4 text-white">
            <h1 className="text-3xl font-bold mb-4">Find a Service</h1>

            {/* 🔍 SEARCH BAR */}
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur p-3 rounded-xl border border-white/20 mb-4">
                <Search size={20} />
                <input
                    className="bg-transparent outline-none flex-1 text-white"
                    placeholder="Search plumber, nurse, driver..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </div>

            {/* 🎛 FILTER BAR */}
            <div className="flex items-center gap-2 mb-6">
                <button className="bg-purple-600/60 px-4 py-2 rounded-xl flex items-center gap-2 border border-white/20">
                    <Filter size={16} />
                    Filters
                </button>
            </div>

            {/* 🗂 CATEGORIES */}
            <h2 className="text-lg font-semibold mb-2">Categories</h2>
            <div className="flex gap-3 overflow-x-auto pb-3 mb-6">
                {categories.map((cat) => {
                    const Icon = cat.icon;
                    const active = category === cat.id;

                    return (
                        <button
                            key={cat.id}
                            onClick={() => setCategory(cat.id)}
                            className={`px-4 py-2 rounded-xl flex items-center gap-2 border
              ${active ? "bg-purple-600 text-white" : "bg-white/10 text-white/70 border-white/20"}`}
                        >
                            <Icon size={18} /> {cat.label}
                        </button>
                    );
                })}
            </div>

            {/* SERVICE LIST */}
            {filtered.length === 0 ? (
                <p className="text-white/60 text-center mt-10">No services found.</p>
            ) : (
                <div className="grid grid-cols-1 gap-4">
                    {filtered.map((service) => (
                        <div
                            key={service.id}
                            onClick={() => router.push(/services/${ service.id })}
                            className="bg-white/10 p-4 rounded-xl border border-white/20 hover:bg-white/20 transition cursor-pointer"
                        >
                            <h3 className="text-xl font-semibold mb-1">{service.title}</h3>
                            <p className="text-sm text-white/70 mb-2">{service.location || "Unknown Location"}</p>

                            {service.price && (
                                <p className="text-purple-300 font-bold">From ${service.price}</p>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}