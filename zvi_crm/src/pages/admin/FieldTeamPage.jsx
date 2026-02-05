import LocalStorageService from "@/utils/localStorage";
import AgentList from "./AgentList";
import AgentAssignedList from "@/components/AgentAssignedList";

const FieldTeamPage = () => {
  const userData = LocalStorageService.getUser();
  const role = userData?.role;

  // admin / superadmin → agent list
  if (role === "superadmin" || role === "admin") {
    return <AgentList />;
  }

  // field agent view
  return <AgentAssignedList />;
};

export default FieldTeamPage;
