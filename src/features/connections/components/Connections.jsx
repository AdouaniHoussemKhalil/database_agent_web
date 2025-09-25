import Button from "../../../components/common/Button";
import { LoadingComponent } from "../../../components/LoadingComponent";
import { ConnectionList } from "./ConnectionsList";
import { useNavigate } from "react-router";
import { routes } from "../../../components/routing/Routes";
import { useConnections } from "../../../contexts/ConnectionContext";
import { useTheme } from "../../../contexts/ThemeContext";
import H1 from "../../../components/common/Title";

const Connections = () => {
  const { connections, setConnections, useActifConnection, isLoading } =
    useConnections();
  const { darkMode } = useTheme();

  const navigate = useNavigate();

  const handleAddConnectionButton = () => {
    navigate(`${routes.addConnection}`);
  };

  const onDeleteNotify = (connId) => {
    const newConnections = connections.filter((conn) => conn.id !== connId);
    setConnections(newConnections);
    useActifConnection(null);
  };

  if (isLoading) {
    return <LoadingComponent />;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-1 p-4">
        <H1 value={"Mes connexions"} />
        <Button
          text="Nouvelle connexion"
          onClick={handleAddConnectionButton}
          mr={0}
        />
      </div>
      <div
        className={`flex justify-between items-center pb-4 mb-6  border-b-4 ${
          darkMode ? "border-gray-700" : "border-gray-300"
        }`}
      ></div>
      <ConnectionList
        connections={connections}
        onDeleteNotify={onDeleteNotify}
      />
    </div>
  );
};

export default Connections;
