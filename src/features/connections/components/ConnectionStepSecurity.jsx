import { useEffect } from "react";

export const ConnectionStepSecurity = ({ data, onChange }) => {
  const trustedConnection = data.trusted_connection;

  useEffect(() => {
    if (trustedConnection) {
      onChange("username", "");
      onChange("password", "");
    }
  }, [trustedConnection, onChange]);

  return (
    <div className="space-y-4">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={data.trusted_connection}
          onChange={(e) => onChange("trusted_connection", e.target.checked)}
          className="form-checkbox text-blue-600"
        />
        Utiliser une connexion de confiance (Authentification Windows)
      </label>

      {!trustedConnection && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium">
              Nom d'utilisateur *
            </label>
            <input
              type="text"
              value={data.username}
              onChange={(e) => onChange("username", e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Mot de passe *</label>
            <input
              type="password"
              value={data.passwprd}
              onChange={(e) => onChange("password", e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
          </div>
        </div>
      )}
    </div>
  );
};
