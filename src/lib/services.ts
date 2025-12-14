import { db, storage } from "./firebase";
import { addDoc, collection, getDocs, doc, getDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { Service } from "@/types/Service";

const SERVICE_COLLECTION = "services";

export const postService = async (
    data: Omit<Service, "id" | "createdAt" | "imageUrl">,
    imageFile: File
) => {
    // Upload image
    const imageRef = ref(storage, service_images / ${ Date.now() } - ${ imageFile.name });
    await uploadBytes(imageRef, imageFile);
    const imageUrl = await getDownloadURL(imageRef);

    const newService: Service = {
        ...data,
        imageUrl,
        createdAt: new Date().toISOString(),
    };

    await addDoc(collection(db, SERVICE_COLLECTION), newService);

    return true;
};

export const fetchServices = async () => {
    const snapshot = await getDocs(collection(db, SERVICE_COLLECTION));
    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    })) as Service[];
};

export const fetchServiceById = async (id: string) => {
    const snap = await getDoc(doc(db, SERVICE_COLLECTION, id));
    if (!snap.exists()) return null;
    return { id: snap.id, ...snap.data() } as Service;
};