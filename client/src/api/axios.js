import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const api = axios.create({
    baseURL: BASE_URL,
    withCredentials: true
});

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            !originalRequest._retry &&
            !originalRequest.url.includes("/auth/login") &&
            !originalRequest.url.includes("/auth/refresh")
        ) {
            originalRequest._retry = true;

            try {
                await axios.post(
                    `${BASE_URL}/auth/refresh`,
                    {},
                    { withCredentials: true }
                );

                return api(originalRequest);

            } catch (refreshError) {
                const publicPaths = ["/", "/login", "/signup"];
                const isProfilePath = window.location.pathname.startsWith("/profile/");
                const isProjectPath = window.location.pathname.startsWith("/project/");

                const isPublicRoute = publicPaths.includes(window.location.pathname) || isProfilePath || isProjectPath;

                if (!isPublicRoute) {
                    window.location.href = "/login";
                }

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;
