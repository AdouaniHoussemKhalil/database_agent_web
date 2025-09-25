import { Plus } from "lucide-react";
import { useTheme } from "../../../contexts/ThemeContext";
import { colors } from "../../../components/common/colors";

const AddQueryCell = ({ add }) => {
  const { darkMode } = useTheme();

  return (
    <button
      onClick={add}
      className={`w-[50px] h-[50px] rounded-full mt-2 font-bold flex items-center justify-center 
         text-white cursor-pointer
        bg-green-700`}
    >
      <Plus className="w-5 h-5" />
    </button>
  );
};

export default AddQueryCell;
