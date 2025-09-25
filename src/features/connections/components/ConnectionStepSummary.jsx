import { useTheme } from "../../../contexts/ThemeContext";

export const ConnectionStepSummary = ({ data }) => {
  const { darkMode } = useTheme();

  return (
    <div className="space-y-4">

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <SummaryItem darkMode={darkMode} label="Nom de la connexion" value={data.name} />
        <SummaryItem darkMode={darkMode} label="Hôte" value={data.host} />
        <SummaryItem darkMode={darkMode} label="Port" value={data.driver} />
        <SummaryItem
          darkMode={darkMode}
          label="Type de sécurité"
          value={
            data.trusted_connection
              ? "Connexion de confiance (Windows)"
              : "Authentification SQL"
          }
        />
        {!data.trusted_connection && (
          <SummaryItem label="Nom d'utilisateur" value={data.username} />
        )}

      </div>
    </div>
  );
};

const SummaryItem = ({ label, value, darkMode }) => (
  <div>
    <p className="text-gray-500 font-medium">{label}</p>
    <p className={`${darkMode ? 'text-white' : 'text-black'}`}>
      {value || <em className="text-gray-400">Non renseigné</em>}
    </p>
  </div>
);
