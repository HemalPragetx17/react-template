/* eslint-disable import/no-anonymous-default-export */
import type { AxiosResponse, InternalAxiosRequestConfig } from "axios";
import axios, { AxiosError, AxiosHeaders } from "axios";
import { toast } from "react-toastify";
import { Routing } from "../routes/routing";
import messages from "../shared/constants/messages";
import { HttpStatusCode } from "../shared/enums/http-status-code";
import { adminLogout, updateTokens } from "../store/slices/authSlice";
import type { IApplicationState } from "../store/state/app-state";
import store from "../store/store";
import { getBaseURL } from "../utils/commonFunctions";
import authService from "./auth-service";
import { handleNetworkFailureRedirect, isNetworkFailure } from "./networkInterceptor";

interface AxiosErrors {
    message?: string;
    code?: string;
    config?: RetryableRequestConfig;
    request?: any;
    response?: AxiosResponse;
}

interface RetryableRequestConfig extends InternalAxiosRequestConfig {
    _retry?: boolean;
}

interface QueueItem {
    resolve: (token: string) => void;
    reject: (error: unknown) => void;
}

let isRefreshing = false;
let failedQueue: QueueItem[] = [];

const processQueue = (error: unknown, token: string | null = null) => {
    failedQueue.forEach((promise) => {
        if (error) {
            promise.reject(error);
        } else if (token) {
            promise.resolve(token);
        }
    });
    failedQueue = [];
};

const isRefreshTokenRequest = (url?: string) =>
    !!url && url.includes("refresh-token");

const redirectToMaintenance = (message?: string) => {
    if (message) {
        try {
            sessionStorage.setItem("maintenance_message", message);
        } catch {
            // ignore storage access errors
        }
    }
    const currentPath = window.location.pathname;
    const maintenancePath = Routing.Maintenance;
    if (currentPath !== maintenancePath && !currentPath.endsWith(maintenancePath)) {
        window.location.href = maintenancePath;
    }
};

/**
 * Normalizes any Axios error or API response failure into a clean response object.
 * Returns only the server-provided message (never fabricates client-side fallback messages).
 */
export const normalizeApiError = (error: any) => {
    const responseData = error?.response?.data;
    const serverMessage =
        typeof responseData?.message === "string" && responseData.message.trim()
            ? responseData.message
            : typeof responseData === "string" && responseData.trim()
                ? responseData
                : undefined;

    if (responseData && typeof responseData === "object") {
        return {
            ...responseData,
            message: serverMessage,
            statusCode: error?.response?.status || responseData?.statusCode,
        };
    }

    return {
        message: serverMessage,
        statusCode: error?.response?.status,
        data: responseData,
        success: false,
    };
};

axios.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const storeData: IApplicationState = store?.getState();
        const isRefreshRequest = isRefreshTokenRequest(config.url);
        const authToken = isRefreshRequest
            ? storeData?.UserData?.refreshToken
            : storeData?.UserData?.accessToken;
        const token = authToken ? `Bearer ${authToken}` : "";
        const baseURL = import.meta.env.VITE_BASE_URL || "";
        const apiBaseURL = getBaseURL(baseURL);

        if (config.url && !config.url.startsWith("http") && !config.url.startsWith(apiBaseURL)) {
            config.url = apiBaseURL + config.url;
        }

        config.headers = config.headers ?? new AxiosHeaders();
        if (token) {
            config.headers.set("Authorization", token);
        }
        config.headers.set("ngrok-skip-browser-warning", "69420");

        return config;
    },
    (error: AxiosError) => {
        return Promise.reject(normalizeApiError(error));
    }
);

axios.interceptors.response.use(
    (response: AxiosResponse) => {
        return response;
    },
    async (error: AxiosErrors) => {
        if (isNetworkFailure(error)) {
            handleNetworkFailureRedirect();
            return Promise.reject(normalizeApiError(error));
        }

        const originalRequest = error.config;

        switch (error.response?.status) {
            case HttpStatusCode.ServiceUnavailable:
                redirectToMaintenance(error?.response?.data?.message);
                return Promise.reject(normalizeApiError(error));
            case HttpStatusCode.BadRequest:
            case HttpStatusCode.ConflictError:
            case HttpStatusCode.InternalServerError:
                return Promise.reject(normalizeApiError(error));
            case HttpStatusCode.Unauthorized: {
                if (
                    !originalRequest ||
                    isRefreshTokenRequest(originalRequest.url) ||
                    originalRequest._retry
                ) {
                    if (!isRefreshTokenRequest(originalRequest?.url)) {
                        toast.error(error?.response?.data?.message);
                    }
                    store.dispatch(adminLogout());
                    window.location.reload();
                    return Promise.reject(normalizeApiError(error));
                }

                const storeData: IApplicationState = store.getState();
                const currentRefreshToken = storeData?.UserData?.refreshToken;

                if (!currentRefreshToken) {
                    toast.error(error?.response?.data?.message);
                    store.dispatch(adminLogout());
                    window.location.reload();
                    return Promise.reject(normalizeApiError(error));
                }

                if (isRefreshing) {
                    return new Promise<string>((resolve, reject) => {
                        failedQueue.push({ resolve, reject });
                    }).then((accessToken) => {
                        originalRequest.headers = originalRequest.headers ?? new AxiosHeaders();
                        originalRequest.headers.set("Authorization", `Bearer ${accessToken}`);
                        return axios(originalRequest);
                    });
                }

                originalRequest._retry = true;
                isRefreshing = true;

                return authService
                    .refreshToken()
                    .then((response) => {
                        const newAccessToken = response?.data?.data?.accessToken;
                        if (!response?.data?.success || !newAccessToken) {
                            throw response;
                        }

                        store.dispatch(updateTokens(newAccessToken));
                        processQueue(null, newAccessToken);

                        originalRequest.headers = originalRequest.headers ?? new AxiosHeaders();
                        originalRequest.headers.set("Authorization", `Bearer ${newAccessToken}`);
                        return axios(originalRequest);
                    })
                    .catch((refreshError: any) => {
                        processQueue(refreshError, null);
                        toast.error(
                            refreshError?.response?.data?.message ||
                            refreshError?.data?.message ||
                            messages.SomethingWentWrong
                        );
                        store.dispatch(adminLogout());
                        window.location.reload();
                        return Promise.reject(normalizeApiError(refreshError));
                    })
                    .finally(() => {
                        isRefreshing = false;
                    });
            }
            case HttpStatusCode.Forbidden:
                store.dispatch(adminLogout());
                window.location.reload();
                return Promise.reject(normalizeApiError(error));
            case HttpStatusCode.NotFound:
                window.location.href = Routing.NotFound;
                return Promise.reject(normalizeApiError(error));
        }

        return Promise.reject(normalizeApiError(error));
    }
);

export default {
    get: axios.get,
    post: axios.post,
    put: axios.put,
    delete: axios.delete,
    patch: axios.patch,
};
