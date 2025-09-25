import { createContext, useContext, useState, useEffect } from "react";
import { useSelector } from "react-redux";
import Modal from "../components/common/Modal";

const AuthentificationContext = createContext();

export const useAuthentification = () => {
  return useContext(AuthentificationContext);
};

export const AuthentificationProvider = ({ children }) => {
  const [isSessionExpired, setIsSessionExpired] = useState(false);

  return (
    <AuthentificationContext.Provider
      value={{
        setIsSessionExpired,
      }}
    >
      {children}
      <Modal
        intent={'info'}
        title={"Session expiré"}
        text={"Votre session a expiré. Veuillez vous reconnecter"}
        isOpen={isSessionExpired}
        closeModal={() => setIsSessionExpired(false)}
      />
    </AuthentificationContext.Provider>
  );
};
