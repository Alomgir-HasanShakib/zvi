import { useState } from "react";
import {
  AiOutlineHome,
  AiOutlineUser,
  AiOutlineMenu,
  AiOutlineBell,
} from "react-icons/ai";
import { BiData, BiCheckSquare, BiHistory } from "react-icons/bi";
import { FiLogOut } from "react-icons/fi";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleSignOut = async () => {
    try {
      const response = await authService.login(data);
      if (response?.success) {
        LocalStorageService.setToken(response.data.token);
        LocalStorageService.setUser(response.data.user);
        navigate("/");
        reset();
      }
    } catch (error) {
      handleApiError(error);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar system*/}
      <div
        className={`bg-[#1a1a1a] ${
          isSidebarOpen ? "w-64" : "w-20"
        } min-h-screen transition-all duration-300`}
      >
        <div className="flex items-center p-4 border-b border-gray-700">
          <img src="/boketto-logo.png" alt="Boketto" className="h-8" />
          {isSidebarOpen && (
            <span className="text-white ml-2 text-xl">Stelleronix</span>
          )}
        </div>

        <nav className="mt-4">
          <SidebarItem
            icon={<AiOutlineHome size={20} />}
            text="Dashboard"
            active={true}
            expanded={isSidebarOpen}
          />
          <SidebarItem
            icon={<BiData size={20} />}
            text="Manage Data"
            expanded={isSidebarOpen}
          />
          <SidebarItem
            icon={<BiCheckSquare size={20} />}
            text="Completed Data"
            expanded={isSidebarOpen}
          />
          <SidebarItem
            icon={<BiHistory size={20} />}
            text="Account Logs"
            expanded={isSidebarOpen}
          />
          <SidebarItem
            icon={<AiOutlineUser size={20} />}
            text="Profile"
            expanded={isSidebarOpen}
          />
          <SidebarItem
            onClick={handleSignOut}
            icon={<FiLogOut size={20} />}
            text="Logout"
            expanded={isSidebarOpen}
          />
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white shadow-sm">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center">
              <button
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <AiOutlineMenu size={24} />
              </button>
              <div className="ml-4">
                <span className="text-gray-600">Current Status : </span>
                <span className="text-green-500">Active</span>
              </div>
            </div>
            <div className="flex items-center">
              <div className="relative mr-4">
                <AiOutlineBell size={24} className="text-gray-600" />
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  0
                </span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-600 mr-2">stelleronix.com</span>
                <img
                  src="/avatar.png"
                  alt="Profile"
                  className="h-8 w-8 rounded-full"
                />
              </div>
            </div>
          </div>
        </header>

        {/* dashboard content */}
        <div className="">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

// Sidebar Item Component
const SidebarItem = ({ icon, text, active, expanded }) => {
  return (
    <div
      className={`flex items-center p-4 ${
        active ? "bg-gray-700" : "hover:bg-gray-700"
      } cursor-pointer`}
    >
      <div className="text-gray-300">{icon}</div>
      {expanded && <span className="ml-4 text-gray-300">{text}</span>}
    </div>
  );
};
