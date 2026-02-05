import {
  Home,
  User,
  LogOut,
  Menu,
  User2,
  PhoneCall,
  Users,
  MessageCircle,
  AlignVerticalDistributeCenter,
  AlignVerticalDistributeStart,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { authService, handleApiError } from "@/axios/axios";
import LocalStorageService from "@/utils/localStorage";
import toast from "react-hot-toast";
import { BiSolidReport } from "react-icons/bi";

// Sidebar menu items
const menuItems = [
  {
    icon: Home,
    label: "Dashboard",
    href: "/",
    iconColor: "text-white-400",
    role: ["superadmin", "admin", "calling", "whatsapp", "fieldteam"],
  },
  {
    icon: PhoneCall,
    label: "Calling",
    href: "/tvc",
    iconColor: "text-white-400",
    role: ["calling", "admin", "superadmin"],
  },
  {
    icon: MessageCircle,
    label: "WhatsApp Messaging",
    href: "/whatsapp-messaging",
    iconColor: "text-white-400",
    role: ["admin", "superadmin"],
  },
  {
    icon: Users,
    label: "Field Team",
    href: "/field-team",
    iconColor: "text-white-400",
    role: ["fieldteam", "admin", "superadmin"],
  },

  {
    icon: AlignVerticalDistributeStart,
    label: "Distribute Field Data",
    href: "/field-data-distribute",
    iconColor: "text-white-400",
    role: ["admin", "superadmin"],
  },
  {
    icon: User2,
    label: "Manage Users",
    href: "/manage-user",
    iconColor: "text-white-400",
    role: ["superadmin"],
  },
  {
    icon: User2,
    label: "User Report",
    href: "/user-report",
    iconColor: "text-white-400",
    role: ["admin", "superadmin"],
  },
  {
    icon: BiSolidReport,
    label: "Report",
    href: "/completed-data-calling",
    iconColor: "text-white-400",
    role: ["admin", "superadmin"],
  },

  {
    icon: User,
    label: "Profile",
    href: "/profile",
    iconColor: "text-white-400",
    role: ["superadmin", "admin", "calling", "whatsapp", "fieldteam"],
  },
  {
    icon: LogOut,
    label: "Logout",
    href: "/signin",
    iconColor: "text-white-600",
    role: ["superadmin", "admin", "calling", "whatsapp", "fieldteam"],
  },
];
export function Sidebar() {
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const userData = LocalStorageService.getUser();

  // console.log("userdata", userData?.role);

  // Handle logout functionality
  const handleLogout = async () => {
    try {
      // Call the logout API
      const response = await authService.logout();

      // Always remove token and user data
      LocalStorageService.removeToken();
      LocalStorageService.removeUser();

      // Show success message
      toast.success("Successfully logged out!");

      // Add a slight delay to ensure toast is displayed
      setTimeout(() => {
        navigate("/signin");
      }, 1000); // 1.5 seconds delay
    } catch (error) {
      // Handle errors
      handleApiError(error);
    }
  };

  // Automatically check for token expiration
  useEffect(() => {
    const interval = setInterval(() => {
      const tokenExpirationTime = LocalStorageService.getTokenExpiration();
      const currentTime = Date.now();

      if (tokenExpirationTime && currentTime > tokenExpirationTime) {
        handleLogout(); // Auto logout on token expiration
      }
    }, 1000); // Check every 1 second

    // Cleanup interval on component unmount
    return () => clearInterval(interval);
  }, []);

  const handleMenuClick = (item) => {
    if (item?.label === "Logout") {
      handleLogout(); // Handle logout when Logout menu is clicked
    } else {
      navigate(item?.href);
    }
  };

  return (
    <div
      className={cn(
        "flex flex-col h-screen bg-[#000f52] text-white transition-all duration-300",
        collapsed ? "w-16" : "w-64",
      )}
    >
      <div className="flex items-center p-4 justify-between">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <img className="w-36" src="/zvi_logo.png" alt="" />
            {/* <span className="text-xl font-bold">ZVI</span> */}
          </div>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="text-white hover:bg-[#2a2a2a]"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>

      <nav className="flex-1 p-4">
        {!userData?.email ? null : (
          <ul className="space-y-2">
            {menuItems.map((item, index) => {
              if (!item?.role?.includes(userData?.role)) return;

              return (
                <li key={index}>
                  <Link
                    onClick={() => handleMenuClick(item)}
                    className={cn(
                      "flex items-center gap-4 px-4 py-3 text-gray-300 hover:bg-[#2a2a2a] rounded-lg transition-colors duration-200",
                      location.pathname === item.href ? "bg-[#2a2a2a]" : "",
                    )}
                  >
                    <item.icon className={`h-5 w-5 ${item?.iconColor}`} />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </nav>
    </div>
  );
}
