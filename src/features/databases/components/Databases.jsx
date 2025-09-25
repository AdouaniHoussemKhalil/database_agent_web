import { useState } from "react";
import { useConnections } from "../../../contexts/ConnectionContext";
import { useTheme } from "../../../contexts/ThemeContext";
import { Plus, Save, Trash2, ChevronUp } from "lucide-react";
import Card from "../../../components/common/Card";
import Modal from "../../../components/common/Modal";
import { createDatabase, deleteDatabase } from "../services/databaseServices";

export const Databases = () => {
  const { darkMode } = useTheme();
  const { connections, setConnections, useActifConnection, actifConnection } =
    useConnections();

  const [addingIndex, setAddingIndex] = useState(null);
  const [newDbName, setNewDbName] = useState("");
  const [databaseToDelete, setDatabaseToDelete] = useState(null);

  const handleAddDatabase = async (connId) => {
    if (newDbName.trim() === "") return;
    const response = await createDatabase({ name: newDbName, connection_id: connId });
     const updatedConnections = connections.map((conn) => {
      if (conn.id !== connId) return conn;
      return {
        ...conn,
        databases: [...conn.databases, response.data],
      };
    });
    setConnections(updatedConnections);
    if (actifConnection) {
      useActifConnection({
        ...updatedConnections?.find((x) => x?.id === actifConnection?.id),
        database: actifConnection?.database,
      });
    }

    setNewDbName("");
    setAddingIndex(null);
  };

  const handleDeleteDatabase = async (connId, dbId) => {
    const updatedConnections = connections.map((conn) => {
      if (conn.id !== connId) return conn;
      return {
        ...conn,
        databases: conn.databases.filter((db) => db.id !== dbId),
      };
    });

    await deleteDatabase(dbId).then(() => {
      setConnections(updatedConnections);
      if (
        (actifConnection?.id === connId &&
          actifConnection?.database?.id === dbId) ||
        (actifConnection?.id === connId &&
          !updatedConnections?.find((x) => x?.id === connId)?.databases?.length)
      ) {
        useActifConnection(null);
        return;
      }
      useActifConnection({
        ...updatedConnections?.find((x) => x?.id === actifConnection?.id),
        database: actifConnection?.database,
      });
    });
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-1">
        <h1
          className={`text-3xl font-semibold ${
            darkMode ? "text-white" : "text-black"
          }`}
        >
          Gérer mes base de données
        </h1>
      </div>

      <div className="mt-8 p-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {connections.map((conn, connIndex) => (
            <Card key={connIndex}>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-600"></div>
                <div className="font-semibold text-lg">{conn.name}</div>
                <div className="text-gray-600 text-sm">
                  ({conn.databases.length} base
                  {conn.databases.length > 1 ? "s" : ""} de données)
                </div>
              </div>
              <div className="flex flex-col gap-2">
                {conn.databases.map((db, dbIndex) => (
                  <div
                    key={dbIndex}
                    className="ml-5 pl-4 border-l-4 border-green-500 flex justify-between items-center"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 bg-green-500 rounded-sm" />
                      <div className="text-sm text-gray-700 whitespace-nowrap">
                        {db.name}
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        setDatabaseToDelete({
                          database: db,
                          connId: conn.id,
                        })
                      }
                      className="text-red-500 hover:text-red-700 p-1"
                      title="Supprimer la base"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
                {addingIndex === connIndex && (
                  <div className="ml-5 pl-4 mt-2 relative">
                    <input
                      type="text"
                      className="border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-300 rounded px-3 py-1.5 text-sm w-full pr-10" // pr-10 pour laisser de l’espace au bouton
                      value={newDbName}
                      onChange={(e) => setNewDbName(e.target.value)}
                      placeholder="Nom de la nouvelle base"
                      autoFocus
                    />
                    {newDbName && (
                      <button
                        onClick={() => handleAddDatabase(conn.id)}
                        className="cursor-pointer absolute right-2 top-1/2 -translate-y-1/2 text-green-600"
                        title="Valider la création"
                      >
                        <Save size={18} />
                      </button>
                    )}
                  </div>
                )}
              </div>
              {addingIndex !== connIndex && (
                <div className="flex justify-end mt-3">
                  <button
                    onClick={() => {
                      setAddingIndex(connIndex);
                      setNewDbName("");
                    }}
                    className={`${darkMode ? "text-white" : "text-black"} p-1`}
                    title="Ajouter une base"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              )}
              {addingIndex === connIndex && (
                <div className="flex justify-end mt-3">
                  <button
                    onClick={() => {
                      setAddingIndex(null);
                    }}
                    className={`${darkMode ? "text-white" : "text-black"} p-1`}
                    title="Annuler l'ajout"
                  >
                    <ChevronUp size={20} />
                  </button>
                </div>
              )}
            </Card>
          ))}
        </div>
      </div>
      {databaseToDelete && (
        <Modal
          title="Suppression"
          text={`Êtes-vous sûr de vouloir supprimer les données de cette base de données (${databaseToDelete?.database?.name}) ?`}
          intent="delete"
          itemName={databaseToDelete?.database?.name}
          isOpen={!!databaseToDelete}
          closeModal={() => setDatabaseToDelete(null)}
          onClick={() =>
            handleDeleteDatabase(
              databaseToDelete?.connId,
              databaseToDelete?.database?.id
            )
          }
        />
      )}
    </div>
  );
};
