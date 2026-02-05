import LocalStorageService from "@/utils/localStorage";
import { getModifiedUserRole } from "@/utils/func";
import { useEffect } from "react";
import { handleApiError, userService } from "@/axios/axios";

export default function Header() {
  const userProfile = LocalStorageService.getUser();

  useEffect(() => {
    const getUser = async () => {
      try {
        await userService.getUserProfile();
      } catch (error) {
        handleApiError(error);
      }
    };
    getUser();
  }, []);

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b">
      <div className="flex items-center gap-2">
        <span className="text-gray-600">Current Status : </span>
        <span className="text-green-500 font-medium">Active</span>
      </div>

      <span className="text-blue-700 font-semibold text-3xl">LNT</span>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm text-gray-600">{userProfile?.email}</p>
            <p className="text-xs text-gray-400">
              {getModifiedUserRole(userProfile?.role)}
            </p>
          </div>

          {/* <ProfileMenu />
          <LanguageSelector /> */}
        </div>
      </div>
    </header>
  );
}
