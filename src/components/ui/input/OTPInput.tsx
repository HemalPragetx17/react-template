import type { FieldInputProps, FormikErrors, FormikTouched } from "formik";
import { AnimatePresence, motion } from "framer-motion";
import React, { forwardRef, useRef, useId, useState } from "react";
import { DEFAULT_RADIUS, getRadiusClass, type Radius } from "../shared/radius";
import {
  errorClasses,
  labelClasses,
  getInputVariantClasses,
  type FieldColor,
  type InputWrapperVariant,
} from "../shared/fieldStyles";
import { FieldLabelContent } from "../shared/FieldLabelContent";

interface OTPInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "form" | "onChange" | "size"> {
  label?: string;
  error?: string;
  touched?: boolean;
  containerClassName?: string;
  inputClassName?: string;
  labelClassName?: string;
  errorClassName?: string;
  isRequired?: boolean;
  numInputs?: number;
  autoFocus?: boolean;
  onChange?: ((value: string) => void) | any;
  size?: "sm" | "md" | "lg";
  variant?: Exclude<InputWrapperVariant, "outlined">;
  radius?: Radius;
  color?: FieldColor;
  // Formik integration
  field?: FieldInputProps<string>;
  form?: {
    errors: FormikErrors<any>;
    touched: FormikTouched<any>;
    setFieldValue?: (field: string, value: any, shouldValidate?: boolean) => void;
  };
}

const OTPInput = forwardRef<HTMLInputElement, OTPInputProps>((props, ref) => {
  const {
    label,
    error,
    touched,
    containerClassName = "",
    inputClassName = "",
    labelClassName = "",
    errorClassName = "",
    isRequired = false,
    numInputs = 6,
    autoFocus = false,
    size = "lg",
    variant = "faded",
    radius = DEFAULT_RADIUS,
    color = "success",
    field,
    form,
    value,
    onChange,
    placeholder,
    ...restProps
  } = props;

  const [isFocused, setIsFocused] = useState(false);

  const length = numInputs > 0 ? numInputs : 6;
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const generatedId = useId();

  React.useEffect(() => {
    if (!autoFocus) return;
    const timer = setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 50);
    return () => clearTimeout(timer);
  }, [autoFocus]);

  // Extract field name for accessing error and touched state from form
  const fieldName = field?.name || (props.name as string | undefined) || generatedId;

  // Determine error and touched state - prioritize Formik form data
  const fieldError = fieldName && form?.errors?.[fieldName] ? (form.errors[fieldName] as string) : error;
  const fieldTouched = fieldName && form?.touched?.[fieldName] ? true : touched;

  // Current full OTP string value. Prioritize explicitly passed value prop, fallback to field.value
  const currentValue = value !== undefined ? (value as string ?? "") : (field?.value ?? "");

  // Hide partial length error while user is actively typing inside inputs
  const isTypingPartialValue = isFocused && currentValue.length > 0 && currentValue.length < length;
  const shouldShowError = Boolean(fieldTouched && fieldError && !isTypingPartialValue);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const char = e.target.value;
    const valueArray = currentValue.split("");

    // Ensure array has the correct length
    while (valueArray.length < length) {
      valueArray.push("");
    }

    // Take the last character entered in case multiple characters are present
    valueArray[index] = char.slice(-1);
    const newValue = valueArray.slice(0, length).join("");

    if (form?.setFieldValue && fieldName) {
      form.setFieldValue(fieldName, newValue);
    } else if (field?.onChange) {
      const syntheticEvent = {
        target: {
          name: fieldName || "",
          value: newValue,
        },
      } as React.ChangeEvent<HTMLInputElement>;
      field.onChange(syntheticEvent);
    }

    if (onChange) {
      const syntheticEvent = {
        target: {
          name: fieldName || "",
          value: newValue,
        },
      } as any;
      onChange(syntheticEvent);
    }

    // Move focus to the next input if a character was added
    if (char && index < length - 1) {
      setTimeout(() => {
        inputRefs.current[index + 1]?.focus();
      }, 0);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace") {
      const char = currentValue[index];
      if (!char && index > 0) {
        // If the current input is empty, focus the previous input
        inputRefs.current[index - 1]?.focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text/plain").trim().slice(0, length);
    if (!pastedData) return;

    const valueArray = currentValue.split("");
    for (let i = 0; i < length; i++) {
      valueArray[i] = pastedData[i] || valueArray[i] || "";
    }
    const newValue = valueArray.slice(0, length).join("");

    if (form?.setFieldValue && fieldName) {
      form.setFieldValue(fieldName, newValue);
    } else if (field?.onChange) {
      const syntheticEvent = {
        target: {
          name: fieldName || "",
          value: newValue,
        },
      } as React.ChangeEvent<HTMLInputElement>;
      field.onChange(syntheticEvent);
    }

    if (onChange) {
      const syntheticEvent = {
        target: {
          name: fieldName || "",
          value: newValue,
        },
      } as any;
      onChange(syntheticEvent);
    }

    // Focus the next empty input or the last input
    const nextIndex = Math.min(pastedData.length, length - 1);
    inputRefs.current[nextIndex]?.focus();
  };

  const sizeClasses = {
    sm: "max-w-[2.5rem] text-xs sm:text-sm",
    md: "max-w-[3rem] text-sm sm:text-base",
    lg: "max-w-[3.5rem] text-sm sm:text-base md:text-lg",
  };

  const labelSizeClasses = {
    sm: "text-xs mb-1",
    md: "text-sm mb-1.5",
    lg: "text-base mb-2",
  };

  const variantClass = getInputVariantClasses(variant, color as FieldColor);
  const radiusClass = getRadiusClass(radius);

  return (
    <div className={`w-full flex flex-col justify-end items-start ${containerClassName}`}>
      {/* Label */}
      {label && (
        <label
          htmlFor={fieldName || props.id}
          className={`${labelClasses} text-neutral-700 dark:text-neutral-300 ${labelSizeClasses[size]} ${labelClassName}`}
        >
          <FieldLabelContent label={label} isRequired={isRequired} />
        </label>
      )}

      {/* OTP Inputs Wrapper */}
      <div className="w-full flex justify-between gap-1.5 sm:gap-2">
        {Array.from({ length }).map((_, index) => {
          const charValue = currentValue[index] || "";
          return (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
                if (index === 0 && ref) {
                  if (typeof ref === "function") {
                    ref(el);
                  } else {
                    ref.current = el;
                  }
                }
              }}
              autoFocus={autoFocus && index === 0}
              type="text"
              inputMode="text"
              maxLength={2} // Allow typing a new char over an existing one
              name={fieldName}
              value={charValue}
              onChange={(e) => handleChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onPaste={handlePaste}
              onFocus={(e) => {
                setIsFocused(true);
                if (props.onFocus) props.onFocus(e);
              }}
              onBlur={(e) => {
                setIsFocused(false);
                if (field?.onBlur) {
                  field.onBlur(e);
                }
                if (props.onBlur) {
                  props.onBlur(e);
                }
              }}
              {...restProps}
              className={`
                input-autofill-reset flex-1 min-w-0 aspect-square
                ${sizeClasses[size]}
                text-center font-bold
                ${radiusClass}
                ${variantClass}
                outline-none transition-all duration-200
                focus:outline-none focus:ring-0
                ${shouldShowError
                  ? "!border-red-500 dark:!border-red-500 focus:!border-red-500"
                  : ""
                }
                ${inputClassName}
              `}
            />
          );
        })}
      </div>

      {/* Error */}
      <AnimatePresence>
        {shouldShowError && (
          <motion.p
            key="err"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            className={`${errorClasses} flex justify-center ${errorClassName}`}
          >
            {fieldError}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
});

OTPInput.displayName = "OTPInput";

export default OTPInput;