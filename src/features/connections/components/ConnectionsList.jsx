import { ConnectionCard } from "./ConnectionCard";

export const ConnectionList = ({ connections, onDeleteNotify }) => {
  if (!connections.length) {
    return <></>;
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {connections.map((conn) => (
        <ConnectionCard
          key={conn.id}
          connection={conn}
          onDeleteNotify={onDeleteNotify}
        />
      ))}
    </div>
  );
};
