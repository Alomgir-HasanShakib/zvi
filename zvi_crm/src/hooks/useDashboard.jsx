import { useContext } from "react";
import { DashboardContext } from "./DashboardContextProvider";

const useDashboard = () => {
  const authDashboard = useContext(DashboardContext);
  return authDashboard;
};

export default useDashboard;
