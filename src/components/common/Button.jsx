import { useTheme } from "../../contexts/ThemeContext";
import clsx from "clsx";

const Button = ({
  bgColor = null,
  color = null,
  mt = 2,
  mr = 2,
  br = "rounded-md",
  text = null,
  icon = null,
  iconPosition = null,
  isLoading = false,
  isDisabled = false,
  width = null,
  onClick,
}) => {
  const { darkMode } = useTheme();
  const isInactive = isDisabled || isLoading;

  return (
    <button
      onClick={onClick}
      disabled={isInactive}
      className={clsx(
        "flex items-center gap-2 px-6 py-3 font-semibold transition-opacity duration-200 cursor-pointer mt-5",
        br,
        width,
        `mt-${mt}`,
        `mr-${mr}`,
        isInactive
          ? "bg-gray-300 text-gray-600 cursor-not-allowed opacity-60"
          : bgColor || "bg-green-800",
        isInactive ? "" : color || "text-white"
      )}
    >
      {icon && iconPosition === "left" && !isLoading && icon}
      {text && <span>{text}</span>}
      {icon &&
        !isLoading &&
        (iconPosition === "right" || iconPosition === null) &&
        icon}
      {isLoading && <ButtonSpinner />}
    </button>
  );
};

export default Button;

const ButtonSpinner = () => {
  return (
    <div className="inline-block ml-2">
      <svg
        className="animate-spin h-5 w-5 text-white"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8v8H4z"
        />
      </svg>
    </div>
  );
};
