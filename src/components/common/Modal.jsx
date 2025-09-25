import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { useTheme } from "../../contexts/ThemeContext";
import Button from "./Button";

export default function Modal({
  title,
  text,
  isOpen,
  closeModal,
  onClick,
  actionLoading,
  intent = "delete" | "update" | "info",
}) {
  const { darkMode } = useTheme();

  const handleClick = () => {
    onClick();
    closeModal();
  };

  const bgColor = darkMode ? "bg-[#1E1E1E]" : "bg-white";
  const textColor = darkMode ? "text-white" : "text-black";
  const subTextColor = darkMode ? "text-gray-300" : "text-gray-600";

  const actionColor =
    intent === "update" || intent === "info"
      ? darkMode
        ? "#008490"
        : "#92C96B"
      : darkMode
      ? "#B91C1C"
      : "#DC2626";

  return (
    <Dialog open={isOpen} onClose={closeModal} className="relative z-10">
      <DialogBackdrop className="fixed inset-0 bg-gray-500/75 transition-opacity" />
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <DialogPanel
            className={`relative transform overflow-hidden rounded-lg shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg ${bgColor}`}
          >
            <div className={`px-4 pt-5 pb-4 sm:p-6 sm:pb-4`}>
              <div className="sm:flex sm:items-start">
                <div className="mx-auto flex size-12 shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:size-10">
                  <svg
                    className="h-6 w-6 text-yellow-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.054 0 1.684-1.14 1.105-2.05L13.105 4.95c-.526-.87-1.684-.87-2.21 0L4.977 16.95c-.579.91.051 2.05 1.105 2.05z"
                    />
                  </svg>
                </div>
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                  <DialogTitle
                    as="h3"
                    className={`text-base font-semibold ${textColor}`}
                  >
                    {title}
                  </DialogTitle>
                  <div className="mt-2">
                    <p className={`text-sm ${subTextColor}`}>{text}</p>
                  </div>
                </div>
              </div>
            </div>

            {intent === "info" ? (
              <Button onClick={closeModal} text={"D'accord"} />
            ) : (
              <div
                className={`${
                  darkMode ? "bg-[#2C2C2C]" : "bg-gray-50"
                } px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6`}
              >
                <button
                  type="button"
                  onClick={handleClick}
                  disabled={actionLoading}
                  style={{
                    backgroundColor: actionColor,
                    color: "#fff",
                    opacity: actionLoading ? 0.7 : 1,
                    cursor: actionLoading ? "not-allowed" : "pointer",
                  }}
                  className="inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-semibold sm:ml-3 sm:w-auto"
                >
                  {actionLoading && (
                    <svg
                      className="animate-spin h-4 w-4 mr-2 text-white"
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
                        d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
                      />
                    </svg>
                  )}
                  Confirmer
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className={`mt-3 inline-flex w-full justify-center rounded-md px-3 py-2 text-sm font-semibold ring-1 ring-gray-300 ring-inset sm:mt-0 sm:w-auto ${
                    darkMode
                      ? "bg-[#3A3A3A] text-white ring-gray-500"
                      : "bg-white text-gray-900 hover:bg-gray-50"
                  }`}
                >
                  Annuler
                </button>
              </div>
            )}
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
