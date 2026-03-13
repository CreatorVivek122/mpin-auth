import axios from "axios";

const apiClient = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor (e.g., for adding Auth Tokens)
apiClient.interceptors.request.use(
  async (config) => {
    // Logic to fetch token from SecureStore would go here
    return config;
  },
  (error) => Promise.reject(error),
);

// Response Interceptor (e.g., for handling global errors)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    let message = "An unexpected error occurred";

    if (error.response) {
      message = error.response.data?.message || message;
    } else if (error.request) {
      // The request was made but no response was received
      message = "No response from server. Check your network or API URL.";
      console.error("Network Error Details:", error.message);
    } else {
      message = error.message;
    }

    console.error("API Error:", message);
    return Promise.reject(new Error(message));
  },
);

export default apiClient;
