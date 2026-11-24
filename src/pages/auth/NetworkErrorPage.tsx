import React, { useEffect, useState } from "react";
import { FiHome } from "react-icons/fi";
import { LuRefreshCw, LuWifiOff } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { Routing } from "../../routes/routing";
import authService from "../../services/auth-service";
import { DEFAULT_NETWORK_STORAGE_KEY } from "../../services/networkInterceptor";

export interface NetworkErrorPageProps {
  homeRoute?: string;
  storageKey?: string;
}

export const NetworkErrorPage: React.FC<NetworkErrorPageProps> = ({
  homeRoute = Routing.Dashboard,
  storageKey = DEFAULT_NETWORK_STORAGE_KEY,
}) => {
  const navigate = useNavigate();
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const redirectToPreviousOrHome = () => {
    let targetRoute = homeRoute;
    try {
      const stored = sessionStorage.getItem(storageKey);
      if (stored && !stored.includes(Routing.NetworkError)) {
        targetRoute = stored;
      }
      sessionStorage.removeItem(storageKey);
    } catch {
      // ignore
    }

    setTimeout(() => {
      try {
        navigate(targetRoute, { replace: true });
      } catch {
        window.location.href = targetRoute;
      }
    }, 400);
  };

  const handleRetry = async () => {
    if (isChecking) return;
    setIsChecking(true);
    setErrorMessage(null);

    // 1. Browser offline check
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setIsChecking(false);
      setErrorMessage("Your device is currently offline. Please reconnect to Wi-Fi or mobile data.");
      return;
    }

    // 2. Server-side connectivity check
    try {
      await authService.getHeartbeatCheck();

      // Server answered properly
      redirectToPreviousOrHome();
    } catch (err: any) {
      // If server responded with ANY HTTP status code (401, 403, 404, 500, etc.),
      // the network connectivity itself is restored!
      if (err?.response && err.response.status) {
        redirectToPreviousOrHome();
        return;
      }

      // True network failure persists
      setIsChecking(false);
      setErrorMessage("Still unable to connect to the server. Please check your network and try again.");
    }
  };

  // Automatically trigger connection check when browser fires the "online" event,
  // or on mount if the browser is already online (e.g. after reconnection reload)
  useEffect(() => {
    const handleBrowserOnline = () => {
      handleRetry();
    };

    window.addEventListener("online", handleBrowserOnline);

    if (typeof navigator !== "undefined" && navigator.onLine) {
      handleRetry();
    }

    return () => {
      window.removeEventListener("online", handleBrowserOnline);
    };
  }, []);

  return (
    <div
      className="min-h-screen w-full flex flex-col justify-center items-center px-[1rem] sm:px-[1.5rem] lg:px-[2rem] py-[2rem] sm:py-[2.5rem] select-none transition-colors"
      style={{
        background: "linear-gradient(180deg, #E8F3FE 0%, #FFFFFF 100%)",
      }}
    >
      <main className="w-full max-w-[32rem] mx-auto my-auto">
        <div className="w-full bg-white dark:bg-neutral-900 rounded-[1.5rem] border border-[#D6E8FB] dark:border-neutral-800 shadow-[0_0.5rem_2rem_rgba(15,35,82,0.06)] dark:shadow-[0_0.5rem_2rem_rgba(0,0,0,0.3)] p-[1.75rem] sm:p-[2.5rem] flex flex-col items-center text-center">
          {/* Animated Offline Icon */}
          <div className="relative w-[5rem] h-[5rem] rounded-full bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 flex items-center justify-center text-rose-500 mb-[1.5rem]">
            <span className="absolute inset-0 rounded-full animate-ping bg-rose-400/20" />
            <LuWifiOff className="w-[2.5rem] h-[2.5rem] text-rose-500 relative z-10" />
          </div>

          {/* Title & Description */}
          <h1 className="font-['Euclid_Circular_B',sans-serif] font-bold text-[1.5rem] sm:text-[1.875rem] leading-[1.2] text-[#0F2352] dark:text-white tracking-tight m-0 mb-[0.5rem]">
            No Internet Connection
          </h1>

          <p className="font-['Euclid_Circular_B',sans-serif] font-normal text-[0.875rem] sm:text-[1rem] leading-[1.5rem] text-neutral-600 dark:text-neutral-300 m-0 mb-[1.5rem] max-w-[24rem]">
            We couldn&apos;t connect to the server due to a network interruption or dropped connection. Please check your internet connection and try again.
          </p>

          {/* Dynamic Warning Alert */}
          {errorMessage && (
            <div className="w-full p-[0.75rem] mb-[1.25rem] rounded-[0.75rem] bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 text-[0.8125rem] leading-[1.375rem] text-rose-600 dark:text-rose-400 font-medium text-left">
              {errorMessage}
            </div>
          )}

          {/* Action Buttons */}
          <div className="w-full flex flex-col gap-[0.75rem]">
            <button
              type="button"
              onClick={handleRetry}
              disabled={isChecking}
              className="w-full h-[3rem] px-[1.25rem] rounded-[0.75rem] bg-[#1D84F5] hover:bg-[#1873D6] active:scale-[0.99] text-white font-['Euclid_Circular_B',sans-serif] font-semibold text-[0.9375rem] flex items-center justify-center gap-[0.5rem] transition-all shadow-md disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              <LuRefreshCw className={`w-[1.125rem] h-[1.125rem] ${isChecking ? "animate-spin" : ""}`} />
              <span>{isChecking ? "Checking Connection..." : "Try Again"}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                try {
                  navigate(homeRoute);
                } catch {
                  window.location.href = homeRoute;
                }
              }}
              className="w-full h-[3rem] px-[1.25rem] rounded-[0.75rem] border border-[#D9D9D9] dark:border-neutral-700 bg-white dark:bg-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-700 text-[#0F2352] dark:text-neutral-200 font-['Euclid_Circular_B',sans-serif] font-medium text-[0.9375rem] flex items-center justify-center gap-[0.5rem] transition-all cursor-pointer"
            >
              <FiHome className="w-[1.125rem] h-[1.125rem] text-neutral-400" />
              <span>Go to Home</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default NetworkErrorPage;
