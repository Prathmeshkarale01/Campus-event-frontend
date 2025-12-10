import axios from "axios";

// ✅ Create a reusable Axios instance
const api = axios.create({
  baseURL: "http://localhost:8080/api", // Your Spring Boot backend base URL
  headers: {
    "Content-Type": "application/json",
  },
});

// ✅ Optional: Interceptor for logging requests (useful for debugging)
api.interceptors.request.use(
  (config) => {
    console.log(`📡 [${config.method?.toUpperCase()}] ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ✅ Optional: Interceptor for responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("❌ API Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default api;
