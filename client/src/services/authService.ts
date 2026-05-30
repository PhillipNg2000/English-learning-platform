import api from "./api";

export const loginUser = async (
  email: string,
  password: string
) => {
  const response = await api.post(
    "/login",
    {
      email,
      password,
    }
  );

  return response.data;
};

export const getProfile = async () => {
  const response = await api.get("/profile");
  return response.data;
};

export const updateProfile = async (formData: FormData) => {
  const response = await api.put("/profile", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export const changePassword = async (data: any) => {
  const response = await api.put("/profile/password", data);
  return response.data;
};