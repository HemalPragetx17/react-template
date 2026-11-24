import type { AxiosInstance, AxiosError } from "axios";
import { Routing } from "../routes/routing";

let isRedirecting = false;

export type SpaNavigateFn = (to: string, options?: { replace?: boolean }) => void;
let spaNavigateHandler: SpaNavigateFn | null = null;

export const registerSpaNavigate = (fn: SpaNavigateFn) => {
  spaNavigateHandler = fn;
};

export interface NetworkInterceptorConfig {
  networkErrorRoute?: string;
  storageKey?: string;
}

export const DEFAULT_NETWORK_ERROR_ROUTE = Routing.NetworkError || "/network-error";
export const DEFAULT_NETWORK_STORAGE_KEY = "app_last_network_route";

/**
 * Distinguishes true network failures from standard HTTP error responses.
 */
export const isNetworkFailure = (error: AxiosError | any): boolean => {
  return Boolean(
    !error?.response &&
      (error?.code === "ERR_NETWORK" ||
        error?.code === "ECONNABORTED" ||
        (typeof error?.message === "string" &&
          error.message.toLowerCase().includes("network error")) ||
        (typeof error?.message === "string" &&
          error.message.toLowerCase().includes("failed to fetch")) ||
        (typeof navigator !== "undefined" && !navigator.onLine))
  );
};

/**
 * Saves the current path to sessionStorage (if not already on the error page)
 * and triggers a debounced client-side navigation to the network error route
 * WITHOUT performing a hard browser reload (which would show the browser's dinosaur offline page).
 */
export const handleNetworkFailureRedirect = (
  config: NetworkInterceptorConfig = {}
) => {
  const errorRoute = config.networkErrorRoute || DEFAULT_NETWORK_ERROR_ROUTE;
  const storageKey = config.storageKey || DEFAULT_NETWORK_STORAGE_KEY;

  if (typeof window !== "undefined") {
    const currentPath = window.location.pathname + window.location.search;

    // Prevent infinite redirect loops if already on the network error page
    if (!currentPath.includes(errorRoute)) {
      try {
        sessionStorage.setItem(storageKey, currentPath);
      } catch {
        // ignore sessionStorage exceptions
      }

      // Debounce redirect in case multiple concurrent API calls fail together
      if (!isRedirecting) {
        isRedirecting = true;
        setTimeout(() => {
          isRedirecting = false;
          if (!window.location.pathname.includes(errorRoute)) {
            if (spaNavigateHandler) {
              spaNavigateHandler(errorRoute, { replace: true });
            } else {
              // SPA fallback using history API (avoids hard HTTP GET to remote server)
              window.history.pushState(null, "", errorRoute);
              window.dispatchEvent(new PopStateEvent("popstate"));
            }
          }
        }, 150);
      }
    }
  }
};

/**
 * Attaches a response interceptor to intercept network failures,
 * save the current route to sessionStorage, and redirect to the network error screen.
 */
export const setupNetworkErrorInterceptor = (
  axiosInstance: AxiosInstance,
  config: NetworkInterceptorConfig = {}
) => {
  axiosInstance.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
      if (isNetworkFailure(error)) {
        handleNetworkFailureRedirect(config);
      }
      return Promise.reject(error);
    }
  );
};
