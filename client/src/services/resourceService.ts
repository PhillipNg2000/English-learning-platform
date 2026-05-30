import api from "./api";

export const getResources = async (category?: string) => {
  const url = category ? `/resources?category=${category}` : "/resources";
  const response = await api.get(url);
  return response.data;
};

export const createResource = async (formData: FormData) => {
  const response = await api.post("/resources", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export const updateResource = async (id: string, formData: FormData) => {
  const response = await api.put(`/resources/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export const deleteResource = async (id: string) => {
  const response = await api.delete(`/resources/${id}`);
  return response.data;
};
