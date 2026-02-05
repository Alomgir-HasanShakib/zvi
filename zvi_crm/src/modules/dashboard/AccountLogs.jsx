import React, { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import SpeedDialActions from "@/components/SpeedDial";

const AccountLogs = () => {
  const [activityData, setActivityData] = useState(null);

  const tableData = [
    {
      day: "1",
      date: "2024-11-20",
      tl: "BTL00",
      login: "15:33:58",
      logout: "15:35:17",
      break: "00:00:00",
      working: "00:01:19",
      total: "00:01:19",
    },
  ];

  return (
    <>
      <div className="p-4 sm:p-6 md:p-8 bg-gray-100">
        <h4 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-4">
          Account Logs
        </h4>
        <div className="overflow-x-auto rounded-lg border bg-white shadow-md">
          <table className="min-w-full divide-y divide-gray-200 text-sm text-left">
            <thead className="bg-gray-100 text-gray-800">
              <tr>
                <th className="px-2 sm:px-4 py-2 font-medium">Day</th>
                <th className="px-2 sm:px-4 py-2 font-medium">Date</th>
                <th className="px-2 sm:px-4 py-2 font-medium">TL ID</th>
                <th className="px-2 sm:px-4 py-2 font-medium">Login</th>
                <th className="px-2 sm:px-4 py-2 font-medium">Logout</th>
                <th className="px-2 sm:px-4 py-2 font-medium">Break Hours</th>
                <th className="px-2 sm:px-4 py-2 font-medium">Working Hours</th>
                <th className="px-2 sm:px-4 py-2 font-medium">Total Hours</th>
                <th className="px-2 sm:px-4 py-2 font-medium">View Activity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {tableData.map((row, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-2 sm:px-4 py-2">{row.day}</td>
                  <td className="px-2 sm:px-4 py-2">{row.date}</td>
                  <td className="px-2 sm:px-4 py-2">{row.tl}</td>
                  <td className="px-2 sm:px-4 py-2">{row.login}</td>
                  <td className="px-2 sm:px-4 py-2">{row.logout}</td>
                  <td className="px-2 sm:px-4 py-2">{row.break}</td>
                  <td className="px-2 sm:px-4 py-2">{row.working}</td>
                  <td className="px-2 sm:px-4 py-2">{row.total}</td>
                  <td className="px-2 sm:px-4 py-2">
                    <Dialog.Root>
                      <Dialog.Trigger
                        className="text-blue-500 font-bold cursor-pointer"
                        onClick={() =>
                          setActivityData({
                            login: row.login,
                            logout: row.logout,
                          })
                        }
                      >
                        Get More Info
                      </Dialog.Trigger>
                      <Dialog.Portal>
                        <Dialog.Overlay className="fixed inset-0 bg-black bg-opacity-25" />
                        <Dialog.Content className="fixed top-1/2 left-1/2 w-full max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl transform -translate-x-1/2 -translate-y-1/2 rounded-md bg-white p-4 sm:p-6 shadow-lg">
                          <div className="flex justify-between items-center border-b pb-2">
                            <Dialog.Title className="text-sm sm:text-lg font-semibold text-gray-800">
                              View Activity
                            </Dialog.Title>
                            <Dialog.Close asChild>
                              <button className="text-gray-500 hover:text-gray-800">
                                ✕
                              </button>
                            </Dialog.Close>
                          </div>
                          <div className="mt-4">
                            <ul className="space-y-2">
                              <li className="flex items-center space-x-2">
                                <span className="text-orange-500 font-bold">
                                  •
                                </span>
                                <span className="text-gray-700">
                                  Logged In at:{" "}
                                  <span className="text-blue-600">
                                    {activityData?.login}
                                  </span>
                                </span>
                              </li>
                              <li className="flex items-center space-x-2">
                                <span className="text-orange-500 font-bold">
                                  •
                                </span>
                                <span className="text-gray-700">
                                  Logged Out at:{" "}
                                  <span className="text-blue-600">
                                    {activityData?.logout}
                                  </span>
                                </span>
                              </li>
                            </ul>
                          </div>
                          <div className="mt-6 flex justify-end">
                            <Dialog.Close asChild>
                              <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">
                                Close
                              </button>
                            </Dialog.Close>
                          </div>
                        </Dialog.Content>
                      </Dialog.Portal>
                    </Dialog.Root>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <SpeedDialActions />
    </>
  );
};

export default AccountLogs;
