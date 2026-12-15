import React, { useState } from "react";
import { LuChevronDown, LuRefreshCw } from "react-icons/lu";
import errorBoundaryPlugImg from "../../assets/error-boundary-plug.png?inline";
import { Routing } from "../../routes/routing";

export interface ErrorBoundaryPageProps {
  error?: Error | unknown;
  onReset?: () => void;
}

export const ErrorBoundaryPage: React.FC<ErrorBoundaryPageProps> = ({
  error,
  onReset,
}) => {
  const [showDetails, setShowDetails] = useState(false);

  const errorMessage =
    error instanceof Error
      ? error.stack || error.message
      : typeof error === "string"
        ? error
        : error
          ? JSON.stringify(error, null, 2)
          : "Unknown error occurred.";

  const handleTryAgain = () => {
    if (onReset) {
      onReset();
    } else {
      window.location.reload();
    }
  };

  const handleGoHome = () => {
    window.location.href = Routing.Dashboard;
  };

  return (
    <div className="min-h-screen w-full bg-white dark:bg-neutral-950 flex flex-col items-center justify-between px-[1.5rem] py-[2.5rem] font-['Euclid_Circular_B',sans-serif] select-none">
      <div />

      <div className="w-full max-w-[35rem] flex flex-col items-center text-center">
        {/* Disconnected plug illustration */}
        <div className="mb-[1rem] w-[10rem] h-[10rem] sm:w-[14rem] sm:h-[14rem] lg:w-[20rem] lg:h-[20rem]">
          <img
            src={errorBoundaryPlugImg}
            alt="Something went wrong"
            className="w-full h-full object-contain"
          />
        </div>

        <h1 className="font-bold text-[1.5rem] sm:text-[1.75rem] text-[#0F2352] dark:text-white m-0 leading-tight">
          Something went wrong
        </h1>

        <p className="text-[0.9375rem] sm:text-[1rem] text-[#64748B] dark:text-neutral-400 mt-[0.625rem] mb-[1.75rem] leading-relaxed">
          We ran into an unexpected issue loading this page. Your data is safe.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-[0.75rem]">
          <button
            type="button"
            onClick={handleTryAgain}
            className="inline-flex items-center justify-center gap-[0.5rem] px-[1.375rem] py-[0.6875rem] rounded-[0.625rem] bg-[#003c4f] text-white font-semibold text-[0.9375rem] cursor-pointer transition-colors shadow-xs"
          >
            <LuRefreshCw className="w-[1rem] h-[1rem]" />
            <span>Try Again</span>
          </button>

          <button
            type="button"
            onClick={handleGoHome}
            className="inline-flex items-center justify-center px-[1.375rem] py-[0.6875rem] rounded-[0.625rem] border border-[#D9D9D9] dark:border-neutral-700 bg-white dark:bg-neutral-900 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-[#0F2352] dark:text-white font-semibold text-[0.9375rem] cursor-pointer transition-colors"
          >
            Go Home
          </button>
        </div>
      </div>

      <div className="w-full max-w-[36rem] flex flex-col items-center mt-[2rem]">
        <button
          type="button"
          onClick={() => setShowDetails((prev) => !prev)}
          className="inline-flex items-center gap-[0.375rem] text-[0.8125rem] text-[#64748B] dark:text-neutral-400 hover:text-[#0F2352] dark:hover:text-white cursor-pointer transition-colors bg-transparent border-0 p-0"
        >
          <LuChevronDown
            className={`w-[1rem] h-[1rem] transition-transform duration-200 ${showDetails ? "rotate-180" : ""
              }`}
          />
          <span>{showDetails ? "Hide technical details" : "Show technical details"}</span>
        </button>

        {showDetails && (
          <pre className="mt-[0.75rem] w-full max-h-[12rem] overflow-auto rounded-[0.75rem] bg-[#F8FAFC] dark:bg-neutral-900 border border-[#E2E8F0] dark:border-neutral-800 p-[1rem] text-left text-[0.75rem] text-[#334155] dark:text-neutral-300 whitespace-pre-wrap break-words select-text">
            {errorMessage}
          </pre>
        )}
      </div>
    </div>
  );
};

export default ErrorBoundaryPage;
