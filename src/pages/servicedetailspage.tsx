
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchServiceById } from "@/lib/services";
import { Service } from "@/types/Service";

export default function ServiceDetailsPage() {
    const { id } = useParams();
    const [service, setService] = useState<Service | null>(null);

    useEffect(() => {
        if (!id) return;
        fetchServiceById(id).then((data) => setService(data));
    }, [id]);

    if (!service) return <p className="p-5">Loading...</p>;

    return (
        <div className="p-5 max-w-2xl mx-auto">
            <img
                src={service.imageUrl}
                className="w-full h-72 object-cover rounded-2xl shadow"
            />

            <h1 className="text-3xl font-bold mt-4">{service.serviceName}</h1>
            <p className="text-gray-500">{service.category}</p>

            <div className="mt-3 bg-gray-50 p-4 rounded-2xl shadow-sm">
                <p><strong>Location:</strong> {service.location}</p>
                <p><strong>Experience:</strong> {service.experience} years</p>
                <p><strong>Contact:</strong> {service.contact}</p>
            </div>

            <p className="mt-4 text-gray-700 leading-relaxed">{service.description}</p>

            {service.price ? (
                <p className="mt-4 text-blue-700 font-bold text-xl">
                    Price: ${service.price}
                </p>
            ) : (
                <p className="mt-4 text-green-600 font-bold text-xl">Negotiable</p>
            )}
        </div>
    );
}