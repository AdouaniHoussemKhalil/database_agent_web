import { useState } from "react";
import { QueryCell } from "./QueryCell";
import AddQueryCell from "./AddQueryCell";
import { sendQuestionService } from "../services/iaSqlServices";
import { useConnections } from "../../../contexts/ConnectionContext";

export const QueryNotebook = () => {
  const [queryCells, setQueryCells] = useState([
    {
      show: true,
      input: "",
      answer: null,
      queryUser: "",
      inputMode: "text",
      loading: false,
    },
  ]);
  const [executionInProgress, setExecutionInProgress] = useState(false);
  const { actifConnection } = useConnections();

  const onCloseCell = (index) => {
    if (queryCells.length === 1) {
      return;
    }
    const updated = [...queryCells];
    updated[index].show = false;
    setQueryCells(updated);
  };

  const toggleInputMode = (index, currentMode) => {
    const updated = [...queryCells];
    updated[index].inputMode = currentMode === "text" ? "sql" : "text";
    setQueryCells(updated);
  };

  const onAddCell = () => {
    setQueryCells([...queryCells, { show: true, inputMode: "text" }]);
  };

  const sendQuestion = async (data, index) => {
    try {
      setExecutionInProgress(true);
      const updated = [...queryCells];
      updated[index].loading = true;
      setQueryCells(updated);
      const response = await sendQuestionService({
        question: data.input,
        connection_id: actifConnection?.id,
        database_id: actifConnection?.database?.id,
        type: data.inputMode,
      });
      if (response) {
        const updated = [...queryCells];
        updated[index].answer = response?.data?.answer;
        updated[index].queryUser = response?.data?.sql_query;
        updated[index].loading = false;
        setQueryCells(updated);
      }
      setExecutionInProgress(false);
    } catch (error) {
    } finally {
      const updated = [...queryCells];
      updated[index].loading = false;
      setQueryCells(updated);
      setExecutionInProgress(false);
    }
  };

  const onChangeCellInput = (index, value) => {
    setQueryCells((prevCells) =>
      prevCells.map((cell, i) =>
        i === index ? { ...cell, input: value } : cell
      )
    );
  };

  return (
    <div className="w-full p-10">
      <div
        style={{
          display: "grid",
          placeItems: "center",
          gap: "20px",
        }}
      >
        {queryCells.map((cell, index) => (
          <QueryCell
            key={index}
            show={cell.show}
            executionInProgress={executionInProgress}
            loading={cell.loading}
            answer={cell.answer}
            inputMode={cell.inputMode}
            queryUsed={cell.queryUser}
            index={index + 1}
            toggleInputMode={() => toggleInputMode(index, cell.inputMode)}
            onClose={() => onCloseCell(index)}
            onChange={onChangeCellInput}
            onSubmit={() =>
              sendQuestion(
                { input: cell.input, inputMode: cell.inputMode },
                index
              )
            }
          />
        ))}
        <AddQueryCell add={onAddCell} />
      </div>
    </div>
  );
};
