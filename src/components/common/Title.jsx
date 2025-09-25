import { useTheme } from "../../contexts/ThemeContext";

const H1 = ({ value }) => {
  const { darkMode } = useTheme();

  return (
    <h1
      className={`text-3xl font-semibold ${
        darkMode ? "text-white" : "text-black"
      }`}
    >
      {value}
    </h1>
  );
};

export default H1;
