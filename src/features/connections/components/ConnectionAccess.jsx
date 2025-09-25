import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import { useState } from "react";
import { useTheme } from "../../../contexts/ThemeContext";
import Button from "../../../components/common/Button";

export default function ConnectionAccess({
  data,
  isForUpdate,
  isOpen,
  closeModal,
  onClick,
}) {
  const [login, setLogin] = useState(data?.username ?? "");
  const [password, setPassword] = useState(data?.password ?? "");

  const { darkMode } = useTheme();

  const handleClick = () => {
    if (isForUpdate) {
      onClick(data?.id, login, password);
    } else {
      onClick((prevState) => ({
        ...prevState,
        username: login,
        password: password,
      }));
    }
    closeModal();
  };

  const buttonColor = isForUpdate
    ? darkMode
      ? "#008490"
      : "#92C96B"
    : "#008490";

  return (
    <Dialog open={isOpen} onClose={closeModal} className="relative z-10">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500/75 transition-opacity"
      />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4 text-center sm:items-center sm:p-0">
          <DialogPanel
            transition
            className={`relative transform overflow-hidden rounded-lg shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg ${
              darkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"
            }`}
          >
            <div className="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
              <div className="sm:flex sm:items-start">
                <div
                  className={`mx-auto flex size-12 shrink-0 items-center justify-center rounded-full sm:mx-0 sm:size-10 ${
                    darkMode ? "bg-green-900" : "bg-blue-100"
                  }`}
                >
                  {isForUpdate ? (
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke={buttonColor}
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15.232 5.232l3.536 3.536M9 11l6-6 3 3-6 6H9v-3z"
                      />
                    </svg>
                  ) : (
                    <svg
                      className="h-6 w-6"
                      fill="none"
                      stroke={buttonColor}
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 5v14m7-7H5"
                      />
                    </svg>
                  )}
                </div>
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                  <DialogTitle as="h3" className="text-xl font-semibold">
                    {isForUpdate
                      ? "Modifier vos identifiants"
                      : "Sécuriser votre accès"}
                  </DialogTitle>
                  <div className="mt-2">
                    <p
                      className={`text-sm ${
                        darkMode ? "text-gray-300" : "text-gray-500"
                      }`}
                    >
                      Veuillez entrer le nom d'utilisateur et le mot de passe
                      pour modifier ou sécuriser votre accès.
                    </p>
                    <div className="mt-4 space-y-4">
                      <input
                        type="text"
                        name="login"
                        value={login}
                        onChange={(e) => setLogin(e.target.value)}
                        placeholder="Nom d'utilisateur"
                        className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 ${
                          darkMode
                            ? "bg-gray-700 border-gray-600 text-white focus:ring-green-700"
                            : "bg-white border-gray-300 focus:ring-black"
                        }`}
                      />
                      <input
                        type="password"
                        name="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Mot de passe"
                        className={`w-full p-3 border rounded-md focus:outline-none focus:ring-2 ${
                          darkMode
                            ? "bg-gray-700 border-gray-600 text-white focus:ring-green-700"
                            : "bg-white border-gray-300 focus:ring-black"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`px-4 py-3 sm:flex sm:flex-row-reverse sm:px-6 ${
                darkMode ? "bg-gray-700" : "bg-gray-50"
              }`}
            >
              <Button
                text={isForUpdate ? "Modifier" : "Ajouter"}
                onClick={handleClick}
                isDisabled={!login || !password}
              />
              <Button text={"Annuler"} onClick={closeModal} bgColor={"bg-gray-500"} />
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
