import { connectSocket, disconnectSocket } from "@/sockets/socket";
import { createContext, useEffect } from "react";

export const DashboardContext = createContext(null);
const DashboardContextProvider = ({ children }) => {
  const dashboardInfo = {};
  useEffect(() => {
    connectSocket();

    return () => {
      disconnectSocket();
    };
  }, []);

  return (
    <DashboardContext.Provider value={dashboardInfo}>
      {children}
    </DashboardContext.Provider>
  );
};

export default DashboardContextProvider;
