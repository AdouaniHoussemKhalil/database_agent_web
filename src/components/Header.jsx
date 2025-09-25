import { useTheme } from "../contexts/ThemeContext";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { useConnections } from "../contexts/ConnectionContext";
import { Plug, ChevronDown, Circle, LogOut } from "lucide-react";
import { useDispatch } from "react-redux";
import { logout } from "../store/slices/authSlice";
import clsx from "clsx";

const Header = () => {
  const { darkMode } = useTheme();
  const { connections, actifConnection, useActifConnection } = useConnections();
  const dispatch = useDispatch();

  const authenticatedString = localStorage.getItem("user");
  const authenticated = authenticatedString
    ? JSON.parse(authenticatedString)
    : null;

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleSelectDatabase = (conn, db) => {
    const actif = { ...conn, database: db };
    useActifConnection(actif);
  };

const ActifConnectionLabel = () => {
  if (actifConnection === null) return <span className="text-sm text-gray-500">Sélectionner une connexion</span>;

  return (
    <span className="text-sm">
      <span className="font-medium">{actifConnection?.name}</span>
      <span className="text-xs text-gray-500"> — {actifConnection?.database?.name}</span>
    </span>
  );
};
  const Badge = () => {
    const colors = [
      "bg-green-700",
      "bg-blue-600",
      "bg-yellow-600",
      "bg-red-600",
      "bg-purple-600",
      "bg-pink-600",
    ];

    const username = authenticated?.username ?? "";
    const firstCharacter = username.charAt(0)?.toUpperCase() || "U";
    const index = username ? username.charCodeAt(0) % colors.length : 0;
    const bgColor = colors[index];

    return (
      <div
        className={`w-8 h-8 rounded-full ${bgColor} text-white flex items-center justify-center font-semibold text-sm`}
      >
        {firstCharacter}
      </div>
    );
  };

  return (
    <header
      className={`w-full flex items-center justify-between px-4 py-3  top-0 z-50 shadow-md transition-all duration-300 ${
        darkMode ? "bg-[#1E1E1E] text-white" : "bg-white text-black"
      }`}
    >
      <Menu as="div" className="relative">
        <MenuButton
          className={clsx(
            "flex items-center justify-between gap-2 px-3 py-2 rounded-md text-sm font-medium transition w-70",
            darkMode
              ? "bg-[#2B2B2B] text-white hover:bg-[#333]"
              : "bg-gray-100 text-black hover:bg-gray-200"
          )}
        >
          <div className="flex items-center gap-2">
            <Plug size={16} className="text-green-500" />
            {ActifConnectionLabel()}
          </div>
          {connections.length > 1 && (
            <ChevronDown size={16} className="opacity-70" />
          )}
        </MenuButton>

        {connections.length > 0 && (
          <MenuItems
            className={clsx(
              "absolute left-0 mt-2 w-52 rounded-md shadow-lg focus:outline-none z-10",
              darkMode ? "bg-[#2B2B2B] text-white" : "bg-white text-black"
            )}
          >
            {connections.map((conn) => (
              <div key={conn.id} className="px-2 py-1">
                <div className="text-xs font-semibold text-gray-500 uppercase px-2 py-1">
                  {conn.name}
                </div>
                {conn.databases?.map((db) => (
                  <MenuItem key={`${conn.id}-${db.id}`}>
                    {({ active }) => (
                      <button
                        onClick={() => handleSelectDatabase(conn, db)}
                        className={clsx(
                          "w-full flex items-center gap-2 px-6 py-2 text-sm text-left",
                          active && (darkMode ? "bg-[#333]" : "bg-gray-100")
                        )}
                      >
                        <span className="w-2 h-2 rounded-full bg-green-500" />
                        {db.name}
                      </button>
                    )}
                  </MenuItem>
                ))}
              </div>
            ))}
          </MenuItems>
        )}
      </Menu>

      {authenticated ? (
        <Menu as="div" className="relative">
          <MenuButton className="cursor-pointer flex items-center gap-2 p-1 rounded-full hover:bg-gray-200 dark:hover:bg-[#333] transition">
            <Badge />
          </MenuButton>
          <MenuItems
            className={`absolute right-0 mt-2 w-48 rounded-md shadow-lg overflow-hidden ${
              darkMode ? "bg-[#2B2B2B] text-white" : "bg-white text-black"
            }`}
          >
            <MenuItem>
              {({ active }) => (
                <button
                  className={`w-full px-4 py-2 text-left text-sm ${
                    active ? (darkMode ? "bg-[#333]" : "bg-gray-100") : ""
                  }`}
                >
                  Profil
                </button>
              )}
            </MenuItem>
            <MenuItem>
              {({ active }) => (
                <button
                  onClick={handleLogout}
                  className={`w-full px-4 py-2 text-left text-sm flex items-center gap-2 ${
                    active ? (darkMode ? "bg-[#333]" : "bg-gray-100") : ""
                  }`}
                >
                  <LogOut size={14} />
                  Déconnexion
                </button>
              )}
            </MenuItem>
          </MenuItems>
        </Menu>
      ) : (
        <p>Se connecter</p>
      )}
    </header>
  );
};

export default Header;
