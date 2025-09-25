import { useState, useEffect, useRef } from "react";
import { Pencil, Trash, Eye, MoreVertical } from "lucide-react";
import { useTheme } from "../../../contexts/ThemeContext";
import { useNavigate } from "react-router";
import { routes } from "../../../components/routing/Routes";
import { deleteConnection } from "../services/connectionServices";
import Modal from "../../../components/common/Modal";
import Card from "../../../components/common/Card";

export const ConnectionCard = ({ connection, onDeleteNotify }) => {
  const { darkMode } = useTheme();
  const [connectionToDelete, setConnectionToDelete] = useState(null);
  const [openMenu, setOpenMenu] = useState(false);
  const menuRef = useRef(null);

  const navigate = useNavigate();

  const handleUpdateConnection = () => {
    navigate(`${routes.updateConnection}/${connection.id}`, {
      state: { connection },
    });
  };

  const handleDeleteConnection = async () => {
    await deleteConnection(connection.id).then(() => {
      onDeleteNotify(connection.id);
    });
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <Card>
      <div className="flex justify-between items-center">
        <div>
          <h2
            className={`text-xl font-semibold ${
              darkMode ? "text-white" : "text-gray-800"
            }`}
          >
            {connection.name}
          </h2>
          <p className="text-sm text-gray-500 mt-1">{connection.host}</p>
        </div>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setOpenMenu(true)}
            className="p-1 hover:bg-gray-700 rounded-full"
          >
            <MoreVertical
              className={`w-5 h-5 ${darkMode ? "text-white" : "text-black"}`}
            />
          </button>

          {openMenu && (
            <div
              className={`absolute top-full right-0 mt-2 w-44  ${
                darkMode ? "bg-zinc-700 text-white" : "bg-white text-gray-800"
              }  rounded-md shadow-lg z-50`}
            >
              <button
                onClick={() => {
                  console.log("Voir plus");
                  setOpenMenu(false);
                }}
                className={`w-full px-4 py-2 flex items-center ${
                  darkMode ? "hover:bg-gray-500" : "hover:bg-gray-100"
                }`}
              >
                <Eye className="w-4 h-4 mr-2" />
                Voir plus
              </button>
              <button
                onClick={() => {
                  setOpenMenu(false);
                  handleUpdateConnection();
                }}
                className={`w-full px-4 py-2 flex items-center ${
                  darkMode ? "hover:bg-gray-500" : "hover:bg-gray-100"
                }`}
              >
                <Pencil className="w-4 h-4 mr-2" />
                Modifier
              </button>
              <button
                onClick={() => {
                  setOpenMenu(false);
                  setConnectionToDelete(connection);
                }}
                className={`w-full px-4 py-2 text-red-600 font-bold   flex items-center ${
                  darkMode ? "hover:bg-gray-500" : "hover:bg-gray-100"
                }`}
              >
                <Trash className="w-4 h-4 mr-2" />
                Supprimer
              </button>
            </div>
          )}
        </div>
      </div>
      <div>
        {connection.trusted_connection ? (
          <span className="inline-block mt-3 px-2 py-1 text-xs rounded-full bg-green-100 text-green-700">
            Connexion de confiance (Windows Authentification)
          </span>
        ) : (
          <span className="inline-block mt-3 px-2 py-1 text-xs rounded-full bg-yellow-100 text-green-700">
            Authentification SQL
          </span>
        )}
      </div>
      {connectionToDelete && (
        <Modal
          title="Suppression"
          text={`Êtes-vous sûr de vouloir supprimer les données de cette connexion (${connection.name}) ?`}
          intent="delete"
          itemName={connection.name}
          isOpen={!!connectionToDelete}
          closeModal={() => setConnectionToDelete(null)}
          onClick={() => handleDeleteConnection()}
        />
      )}
    </Card>
  );
};
