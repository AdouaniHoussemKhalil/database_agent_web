import { useTheme } from "../../../contexts/ThemeContext";

export const ConnectionStepGeneral = ({ data, onChange }) => {
  const {darkMode} = useTheme();
  const textColor = darkMode ? 'text-gray-200' : 'text-gray-700';
  return (
    <div className="space-y-4">
      <div>
        <label className={`block text-sm font-medium ${textColor}`}>
          Nom de la connexion *
        </label>
        <input
          type="text"
          value={data.name}
          onChange={(e) => onChange("name", e.target.value)}
          className={`mt-1 w-full px-3 py-2 ${textColor} border rounded-md shadow-sm focus:outline-none`}
        />
      </div>

      <div>
        <label className={`block text-sm font-medium ${textColor}`}>
          Hôte *
        </label>
        <input
          type="text"
          value={data.host}
          onChange={(e) => onChange("host", e.target.value)}
          className={`mt-1 w-full px-3 py-2 ${textColor} border rounded-md shadow-sm focus:outline-none`}
        />
      </div>
    </div>
  );
};
