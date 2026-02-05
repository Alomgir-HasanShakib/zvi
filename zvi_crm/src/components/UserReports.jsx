import { handleApiError, sessionsService, userService } from "@/axios/axios";
import React, { useState, useEffect } from "react";

const UserReports = () => {
  const [loading, setLoading] = useState(true);
  const [userActivity, setUserActivity] = useState([]);
  const [userSession, setUserSession] = useState([]);

  // Fetch user activity data
  useEffect(() => {
    const getUserActivity = async () => {
      try {
        const result = await userService.getUserActivityReport({});
        if (result?.success) {
          setUserActivity(result?.data || []); // Fallback to empty array
          setLoading(false); // Set loading to false after data is loaded
        }
      } catch (error) {
        handleApiError(error);
        setLoading(false); // Ensure loading stops on error
      }
    };
    getUserActivity();
  }, []);
  useEffect(() => {
    const getUserSession = async () => {
      try {
        const result = await sessionsService.todaysSessions({});
        if (result?.success) {
          setUserSession(result?.data || []); // Fallback to empty array
          setLoading(false); // Set loading to false after data is loaded
        }
      } catch (error) {
        handleApiError(error);
        setLoading(false); // Ensure loading stops on error
      }
    };
    getUserSession();
  }, []);

  // Debugging output
  // console.log("UserSession Data:", userSession);

  // Status color function
  const getStatusColor = (isActive) => {
    return isActive ? "bg-green-500" : "bg-gray-500"; // Green for active, gray for inactive
  };

  const dateToDateTimeString = (date) => {
    if (!date) return "N/A"; 
    const dateObj = new Date(date);
    const year = dateObj.getFullYear();
    const month = String(dateObj.getMonth() + 1).padStart(2, "0");
    const day = String(dateObj.getDate()).padStart(2, "0");
    const hours = String(dateObj.getHours()%12).padStart(2, "0");
    const minutes = String(dateObj.getMinutes()).padStart(2, "0");
    const seconds = String(dateObj.getSeconds()).padStart(2, "0");
    const ampm = dateObj.getHours() >= 12 ? "pm" : "am";
    return `${day}-${month}-${year}\n${hours}:${minutes}:${seconds} ${ampm}`;
  }

  return (
    <div className="container mx-auto h-full flex">
      {loading ? (
        <div className="border border-blue-300 shadow rounded-md p-4 max-w-sm w-full mx-auto">
          <div className="animate-pulse flex space-x-4">
            <div className="rounded-full bg-slate-700 h-10 w-10"></div>
            <div className="flex-1 space-y-6 py-1">
              <div className="h-2 bg-slate-700 rounded"></div>
              <div className="space-y-3">
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-2 bg-slate-700 rounded col-span-2"></div>
                  <div className="h-2 bg-slate-700 rounded col-span-1"></div>
                </div>
                <div className="h-2 bg-slate-700 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      ) : userActivity.length > 0 ? (
        <div className="overflow-x-auto grow">
          <table className="min-w-full border-collapse border border-gray-200 text-sm bg-white h-full">
            <thead>
              <tr className="bg-gray-400 text-white border-gray-200">
                <th className="py-3 px-6 text-left font-semibold border border-gray-300">
                  Sl No
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Email
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Name
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Check-in Time
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Check-out Time
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Last Login
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Total Work Duration
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Tea Break
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Tea Break Duration
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Bio Break
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Bio Break Duration
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Lunch Break
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Lunch Break Duration
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Team Huddle
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Team Huddle Duration
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Quality Break
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Quality Break Duration
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Training Break
                </th>
                <th className="py-3 px-4 font-medium border border-gray-300">
                  Training Break Duration
                </th>
                {/* <th className="py-3 px-4 font-medium border border-gray-300">
                  Break Duration
                </th> */}

                {/* <th className="py-3 px-4 font-medium border border-gray-300">
                  Login Duration
                </th> */}

                <th className="py-3 px-4 font-medium border border-gray-300">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {userSession &&
                userActivity.map((user, index) => (
                  <tr key={index} className="hover:bg-gray-100">
                    <td className="py-3 px-4 border border-gray-300">
                      {index + 1}
                    </td>
                    <td className="py-3 px-4 border border-gray-300">
                      {user?.email || "N/A"}
                    </td>
                    <td className="py-3 px-4 border border-gray-300">
                      {user?.name || "N/A"}
                    </td>
                    <td className="py-3 px-4 border border-gray-300">
                      {dateToDateTimeString(user?.checkIn)}
                    </td>
                    <td className="py-3 px-4 border border-gray-300">
                      {dateToDateTimeString(user?.checkOut)}
                    </td>
                    <td className="py-3 px-6 border border-gray-300">
                      {dateToDateTimeString(user?.lastLogin)}
                    </td>
                    <td className="py-3 px-6 border border-gray-300">
                      {user?.loginDuration ? `${user?.loginDuration} ` : "N/A"}
                    </td>
                    <td className="py-3 px-4 border border-gray-300">
                      {user?.tea_break_times ? user?.tea_break_times : "0"}{" "}
                      Times
                    </td>
                    <td className="py-3 px-4 border border-gray-300">
                      {user?.tea_break_duration
                        ? user?.tea_break_duration
                        : "N/A"}
                    </td>
                    <td className="py-3 px-6 border border-gray-300">
                      {user?.bio_break_times
                        ? `${user?.bio_break_times} `
                        : "0"}
                      {""} Times
                    </td>
                    <td className="py-3 px-6 border border-gray-300">
                      {user?.bio_break_duration
                        ? `${user?.bio_break_duration} `
                        : "N/A"}
                    </td>
                    <td className="py-3 px-6 border border-gray-300">
                      {user?.lunch_break_times
                        ? `${user?.lunch_break_times} `
                        : "0"}
                      {""} Times
                    </td>
                    <td className="py-3 px-6 border border-gray-300">
                      {user?.lunch_break_duration
                        ? `${user?.lunch_break_duration} `
                        : "N/A"}
                    </td>
                    <td className="py-3 px-6 border border-gray-300">
                      {user?.team_huddle_times
                        ? `${user?.team_huddle_times} `
                        : "N/A"}
                    </td>
                    <td className="py-3 px-6 border border-gray-300">
                      {user?.team_huddle_duration
                        ? `${user?.team_huddle_duration} `
                        : "N/A"}
                    </td>
                    <td className="py-3 px-6 border border-gray-300">
                      {user?.quality_break_times
                        ? `${user.quality_break_times}`
                        : "0"}
                      {""} Times
                    </td>
                    <td className="py-3 px-6 border border-gray-300">
                      {user?.quality_break_duration
                        ? `${user.quality_break_duration}`
                        : "N/A"}
                    </td>
                    <td className="py-3 px-6 border border-gray-300">
                      {user?.training_break_times
                        ? `${user.training_break_times}`
                        : "0"}
                      {""} Times
                    </td>
                    <td className="py-3 px-6 border border-gray-300">
                      {user?.training_break_duration
                        ? `${user.training_break_duration}`
                        : "N/A"}
                    </td>

                    {/* <td className="py-3 px-6 border-b border-gray-300">
                      {user?.totalDuration ? `${user?.totalDuration} ` : "N/A"}
                    </td> */}
                    <td className="py-3 px-6 border-b border-gray-300">
                      <span
                        className={`py-1 px-3 rounded-full text-white ${getStatusColor(
                          user?.active
                        )}`}
                      >
                        {user?.active ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div>No user activity data available.</div>
      )}
    </div>
  );
};

export default UserReports;
