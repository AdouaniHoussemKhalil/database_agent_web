import { useState } from "react";
import { useTheme } from "../contexts/ThemeContext";
import { Sun, Moon, MessageSquare, Database, Server } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { routes } from "./routing/Routes";

const Sidebar = ({ setIsCollapsed }) => {
  const { darkMode, setDarkMode } = useTheme();
  const [isCollapsed, setLocalCollapsed] = useState(false);
  const location = useLocation();

  const toggleDarkMode = () => setDarkMode(!darkMode);
  const toggleCollapse = () => {
    setLocalCollapsed(!isCollapsed);
    setIsCollapsed(!isCollapsed);
  };

  const menuItems = [
    {
      id: "sql",
      label: "Exécute SQL",
      icon: <MessageSquare size={20} />,
      path: routes.sql_convertor,
    },
    {
      id: "connections",
      label: "Connexions",
      icon: <Server size={20} />,
      path: routes.connections,
      childrenPaths: [routes.addConnection, routes.updateConnection],
    },
    {
      id: "databases",
      label: "Bases de données",
      icon: <Database size={20} />,
      path: routes.databases,
    },
  ];

  return (
    <div
      className={`transition-all duration-300 p-4 shadow-lg flex flex-col justify-between
        ${isCollapsed ? "w-20" : "w-56"}
        ${darkMode ? "bg-[#121212] text-[#CCCCCC]" : "bg-white text-black"}`}
      style={{ height: "100vh" }}
    >
      <div>
        <button
          onClick={toggleCollapse}
          className="w-full p-2 text-gray-400 hover:text-white"
        >
          {isCollapsed ? ">" : "<"}
        </button>
        <ul className="mt-4">
          {menuItems.map((item) => {
            const isActive =
              location.pathname === item.path ||
              item.childrenPaths?.includes(location.pathname);

            return (
              <li key={item.id}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-4 p-3 rounded-md transition-all ${
                    isActive && "bg-green-700 text-white"
                  }`}
                >
                  {item.icon}
                  {!isCollapsed && <span>{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <button
        onClick={toggleDarkMode}
        className="flex items-center gap-4 p-3 hover:bg-[#333] rounded-md text-gray-400 hover:text-white"
      >
        {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        {!isCollapsed && <span>Mode</span>}
      </button>
    </div>
  );
};

export default Sidebar;
