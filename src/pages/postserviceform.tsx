import { useState } from "react";
import { postService } from "@/lib/services";

export default function PostServiceForm() {
    const [loading, setLoading] = useState(false);

    const [serviceName, setServiceName] = useState("");
    const [category, setCategory] = useState("");
    const [experience, setExperience] = useState(0);
    const [location, setLocation] = useState("");
    const [contact, setContact] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState<number | "">("");
    const [negotiable, setNegotiable] = useState(false);
    const [image, setImage] = useState<File | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!image) return alert("Please upload a photo.");

        setLoading(true);

        await postService(
            {
                serviceName,
                category,
                experience,
                location,
                contact,
                description,
                price: price ? Number(price) : undefined,
                negotiable,
                userId: "USER_ID_HERE", // Replace later with auth
            },
            image
        );

        setLoading(false);
        alert("Service posted successfully!");
    };

    return (
        <div className="p-5 max-w-xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Post a Service</h1>

            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <input
                    className="input"
                    placeholder="Service Name"
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                />

                <input
                    className="input"
                    placeholder="Category (Plumber, Teacher, Nurse...)"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />

                <input
                    className="input"
                    type="number"
                    placeholder="Experience (Years)"
                    value={experience}
                    onChange={(e) => setExperience(Number(e.target.value))}
                />

                <input
                    className="input"
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />

                <input
                    className="input"
                    placeholder="Contact Information"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                />

                <textarea
                    className="input h-28"
                    placeholder="Describe your service"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <div className="flex items-center gap-3">
                    <input
                        className="input w-full"
                        type="number"
                        placeholder="Price (Optional)"
                        value={price}
                        onChange={(e) => setPrice(e.target.value ? Number(e.target.value) : "")}
                    />

                    <label className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            checked={negotiable}
                            onChange={() => setNegotiable(!negotiable)}
                        />
                        Negotiable
                    </label>
                </div>

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files?.[0] || null)}
                />

                <button
                    className="bg-blue-600 text-white p-3 rounded-xl shadow"
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Posting..." : "Post Service"}
                </button>
            </form>
        </div>
    );
}