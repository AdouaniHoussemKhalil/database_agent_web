import Header from "./Header";
import { useState } from "react";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      <div className="h-screen flex">
        <Sidebar setIsCollapsed={setIsCollapsed} />
        <div className="flex flex-col flex-1">
          <Header isCollapsed={isCollapsed} />
          <main className="flex-1 p-4 w-full overflow-auto">{children}</main>
        </div>
      </div>
    </>
  );
};

export default Layout;
