import { useTheme } from "../../contexts/ThemeContext";

const Card = ({ children }) => {
  const { darkMode } = useTheme();
  const cardBgColor = darkMode ? "bg-zinc-800" : "bg-gray-100";

  return (
    <div
      className={`${cardBgColor}  shadow-md rounded-2xl p-4 flex flex-col justify-between hover:shadow-lg transition`}
    >
      {children}
    </div>
  );
};

export default Card;
