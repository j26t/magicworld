export interface Service {
    id?: string;
    userId: string;
    serviceName: string;
    category: string;
    description: string;
    experience: number;
    location: string;
    contact: string;
    price?: number;
    negotiable?: boolean;
    imageUrl: string;
    createdAt: string;
}