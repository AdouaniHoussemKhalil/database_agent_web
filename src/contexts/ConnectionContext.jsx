import { useEffect } from "react";
import { createContext, useState, useContext } from "react";
import { getConnections } from "../features/connections/services/connectionServices";
import { getSuggestions } from "../features/databases/services/databaseServices";

const ConnectionContext = createContext();

export const useConnections = () => {
  return useContext(ConnectionContext);
};

export const ConnectionProvider = ({ children }) => {
  const [connections, setConnections] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [autoCompleteSuggestions, setAutoCompleteSuggestions] = useState([]);

  const storedConnection = localStorage.getItem("actifConnection");

  const [actifConnection, setActifConnection] = useState(
    storedConnection ? JSON.parse(storedConnection) : null
  );

  const useActifConnection = (actifConn) => {
    localStorage.removeItem("actifConnection");
    setActifConnection(actifConn);
    if (actifConn) {
      localStorage.setItem("actifConnection", JSON.stringify(actifConn));
    }
  };

  const fetchConnections = async () => {
    try {
      setIsLoading(true);
      const res = await getConnections();
      const data = await res.data;
      setConnections(data);
      setIsLoading(false);
    } catch (error) {
      console.error("Erreur lors de la récupération des connexions", error);
    }
  };

  const getAutoCompleteSuggestions = async () => {
    try {
      await getSuggestions(actifConnection?.database?.id).then((res) =>
        setAutoCompleteSuggestions(res.data)
      );
      console.log(autoCompleteSuggestions);
    } catch (error) {
      console.log("error");
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  useEffect(() => {
    getAutoCompleteSuggestions();
  }, [actifConnection]);

  return (
    <ConnectionContext.Provider
      value={{
        connections,
        setConnections,
        actifConnection,
        useActifConnection,
        isLoading,
        autoCompleteSuggestions,
      }}
    >
      {children}
    </ConnectionContext.Provider>
  );
};
