import apiClient from "../../../services/apiClient";

export const profileApi = {
  getMe: async () => {
    const response = await apiClient.get("/api/auth/me");
    return response.data;
  },
  updateProfile: async (data: { name?: string }) => {
    const response = await apiClient.put("/api/auth/me", data); // Future proofing
    return response.data;
  },
};
