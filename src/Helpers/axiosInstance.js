import axios from "axios";
import { BASE_URL } from "../Constants/endpoints";

const axiosInstance = axios.create();

axiosInstance.defaults.baseURL = BASE_URL;
//axiosInstance.defaults.withCredentials = true;

// Interceptor to inject Token directly into Headers
axiosInstance.interceptors.request.use(
    (config) => {
        // Get user data from local storage
        const dataStr = localStorage.getItem("data");
        if (dataStr && dataStr !== "undefined") {
            try {
                const data = JSON.parse(dataStr);
                if (data && data.token) {
                    // Attach token to Authorization header
                    config.headers.Authorization = `Bearer ${data.token}`;
                }
            } catch (e) {
                console.error("Token injection error:", e);
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default axiosInstance;
