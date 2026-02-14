import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
});

// ✅ REQUEST INTERCEPTOR - Token add karne ke liye
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("adminToken") || sessionStorage.getItem("adminToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log("✅ Token Added:", token.substring(0, 30) + "...");
      console.log("📤 API Request:", config.method.toUpperCase(), config.url);
    } else {
      console.error("❌ NO TOKEN FOUND IN localStorage OR sessionStorage!");
      console.log("📤 API Request (No Auth):", config.method.toUpperCase(), config.url);
    }

    return config;
  },
  (error) => {
    console.error("❌ Request Interceptor Error:", error);
    return Promise.reject(error);
  }
);

// ✅ RESPONSE INTERCEPTOR - Token validation
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      console.error("🔒 Session Expired or Unauthorized. Logging out...");

      // ✅ Clear storage
      localStorage.removeItem("adminToken");
      localStorage.removeItem("adminInfo");
      sessionStorage.removeItem("adminToken");
      sessionStorage.removeItem("adminInfo");

      // Redirect if not already on login page
      if (!window.location.pathname.includes("/login")) {
        window.location.replace("/login");
      }
    }
    return Promise.reject(error);
  }
);

export default api;