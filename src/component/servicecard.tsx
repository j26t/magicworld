import { Link } from "react-router-dom";
import { Service } from "@/types/Service";

interface Props {
    service: Service;
}

export default function ServiceCard({ service }: Props) {
    return (
        <Link
            to={/services/${service.id}}
className = "bg-white rounded-2xl shadow-md hover:shadow-xl transition p-4 flex flex-col gap-3"
    >
      <img
        src={service.imageUrl}
        alt={service.serviceName}
        className="w-full h-48 object-cover rounded-xl"
      />

      <div className="flex flex-col">
        <h3 className="font-bold text-lg text-gray-800">{service.serviceName}</h3>
        <p className="text-sm text-gray-500">{service.category}</p>
        <p className="text-sm text-gray-600">{service.location}</p>

        {service.price ? (
          <p className="mt-2 font-semibold text-blue-600">
            ${service.price}
          </p>
        ) : (
          <p className="mt-2 text-green-600 font-semibold">Negotiable</p>
        )}
      </div>
    </Link >
  );
}