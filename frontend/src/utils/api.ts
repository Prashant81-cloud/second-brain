import axios from "axios";
import { getApiErrorMessage, logApiError } from "./apiError";

export const api = axios.create();

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const message = getApiErrorMessage(error);
        logApiError("api", error);
        window.dispatchEvent(new CustomEvent("app:error", {detail: {message}}));

        return Promise.reject(error);
    }
);

export default api;
