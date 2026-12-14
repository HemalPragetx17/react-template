import React from "react";
import clsx from "clsx";
import { motion } from "framer-motion";
import { FaCheck, FaExclamation } from "react-icons/fa6";

export interface StepItem {
  key?: string | number;
  title: React.ReactNode;
  description?: React.ReactNode;
  meta?: React.ReactNode;
  content?: React.ReactNode;
  icon?: React.ReactNode;
  completedIcon?: React.ReactNode;
  isOptional?: boolean;
  isDisabled?: boolean;
}

export type StepperOrientation = "horizontal" | "vertical";
export type StepperVariant = "numbered" | "icon" | "bullet" | "none";
export type StepperConnectorStyle = "line" | "dotted";
export type StepperColor = "primary" | "secondary" | "success" | "warning" | "danger" | "default";
export type StepperSize = "sm" | "md" | "lg";

export interface StepperProps {
  steps: StepItem[];
  activeStep: number;
  onStepChange?: (stepIndex: number) => void;
  orientation?: StepperOrientation;
  variant?: StepperVariant;
  connectorStyle?: StepperConnectorStyle;
  color?: StepperColor;
  size?: StepperSize;
  showConnector?: boolean;
  showFullConnector?: boolean;
  allowStepClick?: boolean;
  onlyCompletedClickable?: boolean;
  completedSteps?: number[];
  errorSteps?: number[];
  className?: string;
}

const sizeTokens: Record<
  StepperSize,
  {
    circle: string;
    halfPx: number;
    bulletDot: string;
    numberText: string;
    iconSize: string;
    titleText: string;
    descText: string;
  }
> = {
  sm: {
    circle: "w-[26px] h-[26px]",
    halfPx: 13,
    bulletDot: "w-[8px] h-[8px]",
    numberText: "text-[12px] font-semibold",
    iconSize: "w-[12px] h-[12px]",
    titleText: "text-[13px] leading-[18px]",
    descText: "text-[11px] leading-[16px]",
  },
  md: {
    circle: "w-[32px] h-[32px]",
    halfPx: 16,
    bulletDot: "w-[10px] h-[10px]",
    numberText: "text-[14px] font-semibold",
    iconSize: "w-[14px] h-[14px]",
    titleText: "text-[14px] leading-[20px]",
    descText: "text-[12px] leading-[18px]",
  },
  lg: {
    circle: "w-[38px] h-[38px]",
    halfPx: 19,
    bulletDot: "w-[12px] h-[12px]",
    numberText: "text-[15px] font-semibold",
    iconSize: "w-[16px] h-[16px]",
    titleText: "text-[15px] leading-[22px]",
    descText: "text-[13px] leading-[18px]",
  },
};

const activeColorMap: Record<StepperColor, string> = {
  primary: "bg-primary text-white",
  secondary: "bg-secondary text-secondary-foreground",
  success: "bg-success text-white",
  warning: "bg-warning text-white",
  danger: "bg-danger text-white",
  default: "bg-foreground text-white",
};

const bulletActiveRingMap: Record<StepperColor, { ring: string; dot: string; text: string }> = {
  primary: { ring: "border-2 border-primary bg-transparent", dot: "bg-primary", text: "text-primary" },
  secondary: { ring: "border-2 border-secondary bg-transparent", dot: "bg-secondary", text: "text-secondary" },
  success: { ring: "border-2 border-success bg-transparent", dot: "bg-success", text: "text-success" },
  warning: { ring: "border-2 border-warning bg-transparent", dot: "bg-warning", text: "text-warning" },
  danger: { ring: "border-2 border-danger bg-transparent", dot: "bg-danger", text: "text-danger" },
  default: { ring: "border-2 border-foreground bg-transparent", dot: "bg-foreground", text: "text-foreground" },
};

const upcomingColorMap: Record<StepperColor, string> = {
  primary: "bg-primary-50 text-primary",
  secondary: "bg-secondary-50 text-secondary-700",
  success: "bg-success-50 text-success-700",
  warning: "bg-warning-50 text-warning-700",
  danger: "bg-danger-50 text-danger-700",
  default: "bg-neutral-200 text-foreground",
};

const connectorFillMap: Record<StepperColor, string> = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  default: "bg-foreground",
};

const connectorBorderMap: Record<StepperColor, string> = {
  primary: "border-primary",
  secondary: "border-secondary",
  success: "border-success",
  warning: "border-warning",
  danger: "border-danger",
  default: "border-foreground",
};

const Stepper: React.FC<StepperProps> = ({
  steps,
  activeStep,
  onStepChange,
  orientation = "horizontal",
  variant = "numbered",
  connectorStyle = "line",
  color = "primary",
  size = "md",
  showConnector = false,
  showFullConnector = false,
  allowStepClick = true,
  onlyCompletedClickable = true,
  completedSteps,
  errorSteps = [],
  className = "",
}) => {
  const s = sizeTokens[size];
  const effectiveShowFullConnector = variant === "none" ? false : showFullConnector;
  const hasLine = showConnector || effectiveShowFullConnector;

  const isStepCompleted = (index: number) =>
    completedSteps ? completedSteps.includes(index) : index < activeStep;

  const isStepError = (index: number) => errorSteps.includes(index);

  const canClickStep = (index: number, step: StepItem) => {
    if (!allowStepClick || !onStepChange || step.isDisabled) return false;
    if (index === activeStep) return false;
    if (onlyCompletedClickable) {
      return isStepCompleted(index) || index < activeStep;
    }
    return true;
  };

  const getIndicatorClass = (completed: boolean, active: boolean, hasError: boolean) => {
    if (hasError) return "bg-danger text-white";
    if (completed && !active) return activeColorMap[color];
    if (variant === "bullet") {
      return active
        ? bulletActiveRingMap[color].ring
        : "border-2 border-default-300 bg-transparent";
    }
    return active ? activeColorMap[color] : upcomingColorMap[color];
  };

  const renderIndicatorContent = (step: StepItem, index: number, completed: boolean, active: boolean, hasError: boolean) => {
    if (hasError) {
      return <FaExclamation className={s.iconSize} aria-hidden />;
    }
    if (completed && !active) {
      return step.completedIcon ?? <FaCheck className={s.iconSize} aria-hidden />;
    }
    if (variant === "bullet") {
      return active ? (
        <span className={clsx("rounded-full", s.bulletDot, bulletActiveRingMap[color].dot)} />
      ) : null;
    }
    if (variant === "icon" && step.icon) {
      return <span className={clsx("flex items-center justify-center", s.iconSize)}>{step.icon}</span>;
    }
    return <span className={s.numberText}>{index + 1}</span>;
  };

  const renderVerticalConnector = (completed: boolean) => {
    if (connectorStyle === "dotted") {
      const activeOrCompleted = completed || variant === "none";
      return (
        <div className="flex flex-col items-center flex-1 min-h-[28px] my-[6px]">
          <span
            className={clsx(
              "w-[5px] h-[5px] rounded-full shrink-0",
              activeOrCompleted ? connectorFillMap[color] : "bg-default-300",
            )}
          />
          <div
            className={clsx(
              "w-0 flex-1 border-l-2 border-dashed",
              activeOrCompleted ? connectorBorderMap[color] : "border-default-300",
            )}
          />
          <span
            className={clsx(
              "w-[5px] h-[5px] rounded-full shrink-0",
              activeOrCompleted ? connectorFillMap[color] : "bg-default-300",
            )}
          />
        </div>
      );
    }

    return (
      <div
        className={clsx(
          "w-[2px] flex-1 min-h-[20px] bg-default-200 overflow-hidden",
          effectiveShowFullConnector ? "my-0" : "my-[6px] rounded-full",
        )}
      >
        <motion.div
          initial={false}
          animate={{ height: completed ? "100%" : "0%" }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className={clsx("w-full", connectorFillMap[color])}
        />
      </div>
    );
  };

  if (orientation === "vertical") {
    return (
      <nav aria-label="Progress" className={clsx("w-full flex flex-col", className)}>
        {steps.map((step, index) => {
          const completed = isStepCompleted(index);
          const active = index === activeStep;
          const hasError = isStepError(index);
          const clickable = canClickStep(index, step);
          const isLast = index === steps.length - 1;

          if (variant === "none") {
            return (
              <div key={step.key ?? index} className="flex items-stretch gap-[16px]">
                {/* Left rail: Centered title & description + connector */}
                <div className="flex flex-col items-center shrink-0 min-w-[96px]">
                  <button
                    type="button"
                    disabled={!clickable}
                    onClick={() => clickable && onStepChange?.(index)}
                    aria-current={active ? "step" : undefined}
                    className={clsx(
                      "flex flex-col items-center text-center bg-transparent border-0 p-0 focus:outline-none",
                      clickable ? "cursor-pointer" : "cursor-default",
                      step.isDisabled && "opacity-50",
                    )}
                  >
                    <span
                      className={clsx(
                        s.titleText,
                        "transition-colors duration-150",
                        hasError
                          ? "text-danger font-semibold"
                          : active || completed
                            ? "text-foreground font-semibold"
                            : "text-foreground/75 font-medium",
                      )}
                    >
                      {step.title}
                    </span>
                    {step.description && (
                      <span className={clsx(s.descText, "text-default-700 mt-[2px]")}>
                        {step.description}
                      </span>
                    )}
                    {step.isOptional && (
                      <span className="text-[11px] leading-[14px] text-default-600 mt-[2px]">
                        Optional
                      </span>
                    )}
                  </button>

                  {hasLine && !isLast && renderVerticalConnector(completed)}
                </div>

                {/* Right content: Custom content or meta */}
                {(step.content || step.meta) && (
                  <div className={clsx("flex-1 min-w-0", !isLast && "pb-[16px]")}>
                    {step.content ?? (
                      <span className={clsx(s.descText, "text-default-600")}>{step.meta}</span>
                    )}
                  </div>
                )}
              </div>
            );
          }

          return (
            <div key={step.key ?? index} className="flex items-stretch gap-[12px]">
              {/* Left rail: Circle + centered connector */}
              <div className="flex flex-col items-center shrink-0">
                <button
                  type="button"
                  disabled={!clickable}
                  onClick={() => clickable && onStepChange?.(index)}
                  aria-current={active ? "step" : undefined}
                  className={clsx(
                    "bg-transparent border-0 p-0 focus:outline-none",
                    clickable ? "cursor-pointer" : "cursor-default",
                    step.isDisabled && "opacity-50",
                  )}
                >
                  <motion.span
                    initial={false}
                    animate={{ scale: active ? 1.04 : 1 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className={clsx(
                      "rounded-full flex items-center justify-center transition-colors duration-200",
                      s.circle,
                      getIndicatorClass(completed, active, hasError),
                    )}
                  >
                    {renderIndicatorContent(step, index, completed, active, hasError)}
                  </motion.span>
                </button>

                {hasLine && !isLast && renderVerticalConnector(completed)}
              </div>

              {/* Right content: Title, description, optional meta */}
              <button
                type="button"
                disabled={!clickable}
                onClick={() => clickable && onStepChange?.(index)}
                className={clsx(
                  "flex-1 flex items-start justify-between gap-[12px] text-left bg-transparent border-0 p-0 focus:outline-none",
                  !isLast && (hasLine ? "pb-[20px]" : "pb-[16px]"),
                  clickable ? "cursor-pointer" : "cursor-default",
                  step.isDisabled && "opacity-50",
                )}
              >
                <span className="flex flex-col min-w-0 pt-[4px]">
                  <span
                    className={clsx(
                      s.titleText,
                      "transition-colors duration-150",
                      hasError
                        ? "text-danger font-semibold"
                        : active && variant === "bullet"
                          ? clsx(bulletActiveRingMap[color].text, "font-semibold")
                          : active
                            ? "text-foreground font-semibold"
                            : completed
                              ? "text-foreground font-semibold"
                              : "text-foreground/75 font-medium",
                    )}
                  >
                    {step.title}
                  </span>
                  {step.description && (
                    <span className={clsx(s.descText, "text-default-700 mt-[2px]")}>
                      {step.description}
                    </span>
                  )}
                  {step.isOptional && (
                    <span className="text-[11px] leading-[14px] text-default-600 mt-[2px]">
                      Optional
                    </span>
                  )}
                </span>
                {step.meta && (
                  <span className={clsx(s.descText, "shrink-0 pt-[4px] text-default-600")}>
                    {step.meta}
                  </span>
                )}
              </button>
            </div>
          );
        })}
      </nav>
    );
  }

  // Horizontal stacked layout for showFullConnector (matches Image 4: circle on top, label centered below, edge-to-edge line)
  if (effectiveShowFullConnector) {
    return (
      <nav
        aria-label="Progress"
        className={clsx(
          "w-full py-[4px] flex flex-row items-start overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          className,
        )}
      >
        {steps.map((step, index) => {
          const completed = isStepCompleted(index);
          const active = index === activeStep;
          const hasError = isStepError(index);
          const clickable = canClickStep(index, step);
          const isLast = index === steps.length - 1;

          return (
            <div
              key={step.key ?? index}
              className="relative flex-1 min-w-[110px] flex flex-col items-center text-center"
            >
              {/* Edge-to-edge connector line centered on the circle */}
              {!isLast && (
                connectorStyle === "dotted" ? (
                  <div
                    style={{
                      top: `${s.halfPx - 1}px`,
                      left: `calc(50% + ${s.halfPx}px)`,
                      right: `calc(-50% + ${s.halfPx}px)`,
                    }}
                    className={clsx(
                      "absolute h-0 border-t-2 border-dashed",
                      completed ? connectorBorderMap[color] : "border-default-300",
                    )}
                  />
                ) : (
                  <div
                    style={{
                      top: `${s.halfPx - 1}px`,
                      left: `calc(50% + ${s.halfPx}px)`,
                      right: `calc(-50% + ${s.halfPx}px)`,
                    }}
                    className="absolute h-[2px] bg-default-200 overflow-hidden"
                  >
                    <motion.div
                      initial={false}
                      animate={{ width: completed ? "100%" : "0%" }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className={clsx("h-full", connectorFillMap[color])}
                    />
                  </div>
                )
              )}

              <button
                type="button"
                disabled={!clickable}
                onClick={() => clickable && onStepChange?.(index)}
                aria-current={active ? "step" : undefined}
                className={clsx(
                  "group relative z-10 flex flex-col items-center gap-[8px] px-[8px] bg-transparent border-0 focus:outline-none",
                  clickable ? "cursor-pointer" : "cursor-default",
                  step.isDisabled && "opacity-50",
                )}
              >
                <motion.span
                  initial={false}
                  animate={{ scale: active ? 1.04 : 1 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className={clsx(
                    "shrink-0 rounded-full flex items-center justify-center transition-colors duration-200",
                    s.circle,
                    getIndicatorClass(completed, active, hasError),
                  )}
                >
                  {renderIndicatorContent(step, index, completed, active, hasError)}
                </motion.span>

                <span className="flex flex-col items-center min-w-0">
                  <span
                    className={clsx(
                      s.titleText,
                      "transition-colors duration-150",
                      hasError
                        ? "text-danger font-semibold"
                        : active && variant === "bullet"
                          ? clsx(bulletActiveRingMap[color].text, "font-semibold")
                          : active
                            ? "text-foreground font-semibold"
                            : completed
                              ? "text-foreground font-semibold"
                              : "text-foreground/75 font-medium",
                      clickable && "group-hover:text-primary",
                    )}
                  >
                    {step.title}
                  </span>
                  {step.description && (
                    <span className={clsx(s.descText, "text-default-700 mt-[2px]")}>
                      {step.description}
                    </span>
                  )}
                  {step.isOptional && (
                    <span className="text-[11px] leading-[14px] text-default-600 mt-[2px]">
                      Optional
                    </span>
                  )}
                </span>
              </button>
            </div>
          );
        })}
      </nav>
    );
  }

  const containerLayout = hasLine
    ? "flex flex-row items-center overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden gap-[12px]"
    : "flex flex-row flex-wrap items-center gap-[12px] sm:gap-[20px]";

  return (
    <nav aria-label="Progress" className={clsx("w-full py-[4px]", containerLayout, className)}>
      {steps.map((step, index) => {
        const completed = isStepCompleted(index);
        const active = index === activeStep;
        const hasError = isStepError(index);
        const clickable = canClickStep(index, step);
        const isLast = index === steps.length - 1;

        return (
          <div
            key={step.key ?? index}
            className={clsx(
              "flex items-center gap-[12px]",
              hasLine && !isLast && "flex-1 min-w-fit",
            )}
          >
            <button
              type="button"
              disabled={!clickable}
              onClick={() => clickable && onStepChange?.(index)}
              aria-current={active ? "step" : undefined}
              className={clsx(
                "group flex items-center gap-[10px] text-left bg-transparent border-0 p-0 focus:outline-none shrink-0",
                clickable ? "cursor-pointer" : "cursor-default",
                step.isDisabled && "opacity-50",
              )}
            >
              <motion.span
                initial={false}
                animate={{ scale: active ? 1.04 : 1 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className={clsx(
                  "shrink-0 rounded-full flex items-center justify-center transition-colors duration-200",
                  variant === "none" ? "hidden" : s.circle,
                  getIndicatorClass(completed, active, hasError),
                )}
              >
                {renderIndicatorContent(step, index, completed, active, hasError)}
              </motion.span>

              <span className={clsx("flex flex-col min-w-0", variant === "none" && "items-center text-center")}>
                <span
                  className={clsx(
                    s.titleText,
                    "whitespace-nowrap transition-colors duration-150",
                    hasError
                      ? "text-danger font-semibold"
                      : active && variant === "bullet"
                        ? clsx(bulletActiveRingMap[color].text, "font-semibold")
                        : active
                          ? "text-foreground font-semibold"
                          : completed
                            ? "text-foreground font-medium"
                            : "text-foreground/75 font-medium",
                    clickable && "group-hover:text-primary",
                  )}
                >
                  {step.title}
                </span>
                {step.description && (
                  <span className={clsx(s.descText, "text-default-700")}>
                    {step.description}
                  </span>
                )}
                {step.isOptional && (
                  <span className="text-[11px] leading-[14px] text-default-600">
                    Optional
                  </span>
                )}
              </span>
            </button>

            {hasLine && !isLast && (
              connectorStyle === "dotted" ? (
                <div className="flex items-center flex-1 min-w-[24px]">
                  <span
                    className={clsx(
                      "w-[5px] h-[5px] rounded-full shrink-0",
                      completed || variant === "none" ? connectorFillMap[color] : "bg-default-300",
                    )}
                  />
                  <div
                    className={clsx(
                      "h-0 flex-1 border-t-2 border-dashed",
                      completed || variant === "none" ? connectorBorderMap[color] : "border-default-300",
                    )}
                  />
                  <span
                    className={clsx(
                      "w-[5px] h-[5px] rounded-full shrink-0",
                      completed || variant === "none" ? connectorFillMap[color] : "bg-default-300",
                    )}
                  />
                </div>
              ) : (
                <div className="h-[2px] flex-1 min-w-[24px] rounded-full bg-default-200 overflow-hidden">
                  <motion.div
                    initial={false}
                    animate={{ width: completed ? "100%" : "0%" }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className={clsx("h-full rounded-full", connectorFillMap[color])}
                  />
                </div>
              )
            )}
          </div>
        );
      })}
    </nav>
  );
};

export default Stepper;
