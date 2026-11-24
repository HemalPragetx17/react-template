import React, { useEffect, useState } from "react";
import { LuRefreshCw, LuWrench } from "react-icons/lu";
import { Button } from "../../components/ui";
import { Routing } from "../../routes/routing";

const DEFAULT_MAINTENANCE_MESSAGE =
  "The app is currently undergoing maintenance. Please try again later!";

export const MaintenancePage: React.FC = () => {
  const [message, setMessage] = useState<string>(DEFAULT_MAINTENANCE_MESSAGE);
  const [isRetrying, setIsRetrying] = useState<boolean>(false);

  useEffect(() => {
    try {
      const storedMessage = sessionStorage.getItem("maintenance_message");
      if (storedMessage) {
        setMessage(storedMessage);
      }
    } catch {
      // ignore storage access errors
    }
  }, []);

  const handleTryAgain = () => {
    setIsRetrying(true);
    try {
      sessionStorage.removeItem("maintenance_message");
    } catch {
      // ignore
    }
    window.location.href = Routing.Dashboard;
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-between px-[1rem] sm:px-[1.5rem] lg:px-[2rem] py-[2rem] sm:py-[2.5rem] select-none transition-colors"
      style={{
        background: "linear-gradient(180deg, #E8F3FE 0%, #FFFFFF 100%)",
      }}
    >
      <main className="w-full max-w-[45rem] mx-auto my-auto">
        <div className="w-full bg-white dark:bg-neutral-900 rounded-[1.5rem] border border-[#D6E8FB] dark:border-neutral-800 shadow-[0_0.5rem_2rem_rgba(15,35,82,0.06)] dark:shadow-[0_0.5rem_2rem_rgba(0,0,0,0.3)] p-[1.75rem] sm:p-[2.5rem] lg:p-[3rem] flex flex-col items-center text-center">
          <div className="relative mb-[1.5rem]">
            <div className="w-[5rem] h-[5rem] sm:w-[5.5rem] sm:h-[5.5rem] rounded-full bg-[#E8F3FE] dark:bg-blue-950/60 flex items-center justify-center text-[#1D84F5] shadow-[0_0.25rem_1.25rem_rgba(29,132,245,0.18)]">
              <LuWrench className="w-[2.25rem] h-[2.25rem] sm:w-[2.5rem] sm:h-[2.5rem]" />
            </div>
            <span className="absolute -bottom-[0.25rem] -right-[0.25rem] flex h-[1.25rem] w-[1.25rem]">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#1D84F5] opacity-75" />
              <span className="relative inline-flex rounded-full h-[1.25rem] w-[1.25rem] bg-[#1D84F5] border-2 border-white dark:border-neutral-900" />
            </span>
          </div>

          <div className="inline-flex items-center gap-[0.375rem] px-[0.875rem] py-[0.3125rem] rounded-full bg-[#E8F3FE] dark:bg-blue-950/60 text-[#1D84F5] dark:text-[#60A5FA] font-['Euclid_Circular_B',sans-serif] font-semibold text-[0.8125rem] uppercase tracking-wider mb-[1rem]">
            <span>503 Service Unavailable</span>
          </div>

          <h1 className="font-['Euclid_Circular_B',sans-serif] font-bold text-[1.75rem] sm:text-[2.25rem] lg:text-[2.5rem] leading-[1.2] text-[#0F2352] dark:text-white tracking-tight m-0 mb-[0.875rem]">
            Under Maintenance
          </h1>

          <p className="font-['Euclid_Circular_B',sans-serif] font-medium text-[1rem] sm:text-[1.125rem] leading-[1.625rem] text-[#282828] dark:text-neutral-200 m-0 mb-[0.75rem] max-w-[40rem]">
            {message}
          </p>

          <p className="font-['Euclid_Circular_B',sans-serif] font-normal text-[0.875rem] sm:text-[0.9375rem] leading-[1.5rem] text-neutral-500 dark:text-neutral-400 m-0 mb-[2rem] max-w-[38rem]">
            We are performing essential system updates to enhance platform stability and deal security. All member accounts and records remain completely secure. We will be back online shortly.
          </p>

          <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-[0.875rem]">
            <Button
              size="lg"
              onClick={handleTryAgain}
              startContent={<LuRefreshCw className="w-[1.125rem] h-[1.125rem]" />}
            >
              {isRetrying ? "Connecting..." : "Try Again"}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MaintenancePage;

