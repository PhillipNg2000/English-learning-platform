import api from "./api";

export const getLiveClasses = async () => {
    const response = await api.get("/live-classes");
    return response.data;
};

export const createLiveClass = async (data: any) => {
    const response = await api.post("/live-classes", data);
    return response.data;
};

export const updateLiveClass = async (id: string, data: any) => {
    const response = await api.put(`/live-classes/${id}`, data);
    return response.data;
};

export const deleteLiveClass = async (id: string) => {
    const response = await api.delete(`/live-classes/${id}`);
    return response.data;
};
