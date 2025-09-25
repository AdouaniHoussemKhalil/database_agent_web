import { useState } from "react";
import {
  Play,
  X,
  LoaderCircle,
  CheckCircle,
  Database,
  Code2,
} from "lucide-react";
import { colors } from "../../../components/common/colors";
import { useTheme } from "../../../contexts/ThemeContext";
import CodeMirror from "@uiw/react-codemirror";
import { sql } from "@codemirror/lang-sql";
import { autocompletion } from "@codemirror/autocomplete";
import { useConnections } from "../../../contexts/ConnectionContext";

export const QueryCell = ({
  show,
  index,
  loading = false,
  executionInProgress = false,
  answer,
  inputMode,
  queryUsed,
  onClose,
  onChange,
  toggleInputMode,
  onSubmit,
}) => {
  const { darkMode } = useTheme();

  const CellBgColor = darkMode ? "bg-[#1e1e1e]" : "bg-gray-200";
  const CellHeaderBgColor = darkMode
    ? "bg-gray-800 text-white"
    : "bg-gray-200 text-black";

  const CellHeader = () => (
    <div
      className={`w-full flex items-center justify-between px-2 py-1 ${CellHeaderBgColor} `}
    >
      <div className="flex items-center gap-2">
        <button
          disabled={loading || executionInProgress}
          onClick={onSubmit}
          className={`text-sm px-2 py-1 rounded flex items-center justify-center transition-opacity ${
            loading || executionInProgress
              ? "cursor-not-allowed opacity-50 bg-gray-600"
              : `cursor-pointer bg-green-700`
          }`}
        >
          {loading ? (
            <LoaderCircle className="w-3 h-3 animate-spin" />
          ) : (
            <Play className="w-3 h-3" />
          )}
        </button>

        <span className="text-xs text-gray-400">Mode :</span>
        <button
          onClick={toggleInputMode}
          className="flex items-center gap-1 text-xs bg-gray-700 px-2 py-1 rounded"
        >
          {inputMode === "text" ? <Database size={12} /> : <Code2 size={12} />}
          {inputMode === "text" ? "Texte" : "SQL"}
        </button>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm">#{index}</span>
        <button
          onClick={onClose}
          className="cursor-pointer text-sm px-2 py-1 bg-gray-700 rounded"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );

  const DispalyAnswer = () => {
    if (!answer) return null;
    if (typeof answer === "string") {
      return (
        <span>
          <strong>Réponse agent :</strong> {answer}
        </span>
      );
    }

    if (Array.isArray(answer)) {
      const uniqueKeys = Array.from(
        new Set(answer?.flatMap((item) => Object.keys(item)))
      );
      return (
        <table
          className={`w-full border-collapse my-5 ${
            darkMode ? "text-white" : "text-black"
          }`}
        >
          <thead>
            <tr>
              {uniqueKeys.map((key, index) => (
                <th
                  key={index}
                  className="bg-green-900 text-white px-3 py-2 border border-green-900"
                >
                  {key}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {answer.map((item, rowIndex) => (
              <tr key={rowIndex}>
                {uniqueKeys.map((key, colIndex) => (
                  <td
                    key={colIndex}
                    className="border border-green-900 px-3 py-2"
                  >
                    {String(item[key] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    }
  };

  const CellFooter = () =>
    answer ? (
      <div
        className={`w-full px-3 py-3 bg-[${colors.darkGreen}] text-white text-sm border-t border-gray-700 space-y-2`}
      >
        <div className="flex items-start gap-2">
          <CheckCircle size={16} className="mt-0.5 text-white opacity-80" />
          <DispalyAnswer />
        </div>
        {queryUsed && (
          <div className="text-xs text-gray-200 bg-gray-900 p-2 rounded">
            <span className="block font-semibold text-gray-400 mb-1">
              Requête SQL utilisée :
            </span>
            <pre className="whitespace-pre-wrap">{queryUsed}</pre>
          </div>
        )}
      </div>
    ) : null;

  return (
    <>
      {show && (
        <div
          className={`w-full min-h-[150px] flex flex-col border border-green-600 rounded shadow-md shadow-black/60 ${CellBgColor} overflow-hidden`}
        >
          <CellHeader />
          <div className="flex-1 overflow-auto">
            <CellInput
              onChange={onChange}
              index={index - 1}
              inputMode={inputMode}
              darkMode={darkMode}
            />
          </div>
          <CellFooter />
        </div>
      )}
    </>
  );
};

const CellInput = ({ onChange, index, inputMode, darkMode }) => {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  const { autoCompleteSuggestions } = useConnections();

  const autocomplete = () => {
    const suggestions = [];
    autoCompleteSuggestions?.forEach((x) => {
      if (!x?.label) return;

      suggestions.push(x.label);

      const parts = x.label.split(".");
      const shortLabel = parts[parts.length - 1];

      if (shortLabel !== x.label) {
        suggestions.push(shortLabel);
      }
    });

    return suggestions;
  };

  const handleChange = (val) => {
    setValue(val);
    onChange(index, val);

    if (inputMode === "sql") {
      const isSqlQuery =
        /^(SELECT|INSERT|UPDATE|DELETE|WITH|CREATE|DROP|ALTER)\b/i.test(
          val.trim()
        );
      if (!isSqlQuery && val.trim() !== "") {
        setError("Veuillez entrer une requête SQL valide.");
        console.log(error);
      } else {
        setError("");
      }
    } else {
      setError("");
    }
  };

  return (
    <div className="w-full h-1/2">
      <CodeMirror
        value={value}
        height="100px"
        basicSetup={{ lineNumbers: true }}
        width="100%"
        theme={darkMode ? "dark" : "light"}
        extensions={[
          sql({
            schema: autocomplete()?.reduce((s, name) => {
              s[name] = [];
              return s;
            }, {}),
          }),
          autocompletion(),
        ]}
        onChange={handleChange}
      />
      {error && <p className="ml-2 text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
};
