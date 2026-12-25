import { api } from "./api";

export const getDestinations = async () => {
    try {
        const response = await api.get("/destinations");
        return response.data;
    } catch (error) {
        console.error("Failed to fetch destinations:", error);
        throw error;
    }
};