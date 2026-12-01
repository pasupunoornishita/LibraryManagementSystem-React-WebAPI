import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:5041/api",
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    const url = config.url || "";
    const isAuthCall =
        url.includes("/Auth/Login") || url.includes("/Auth/Register");

    if (token && !isAuthCall) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        const url = error.config?.url || "";
        const isAuthCall =
            url.includes("/Auth/Login") || url.includes("/Auth/Register");

        if (status === 401 && !isAuthCall) {
            localStorage.removeItem("token");
            localStorage.removeItem("username");
            localStorage.removeItem("role");

            if (window.location.pathname !== "/") {
                window.location.href = "/";
            }
        }

        return Promise.reject(error);
    }
);

export default api;
