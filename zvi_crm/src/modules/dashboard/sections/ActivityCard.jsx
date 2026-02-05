import dayjs from "dayjs";
import { BiTimeFive } from "react-icons/bi";

const ActivityItem = ({ status, time }) => {
  return (
    <div className="flex items-start space-x-3">
      <div className="w-2 h-2 mt-2 rounded-full bg-orange-500"></div>
      <div className="flex-1">
        <p className="text-gray-700">{status}</p>
        <div className="flex items-center text-gray-400">
          <BiTimeFive className="mr-1" />
          <span>{time}</span>
        </div>
      </div>
    </div>
  );
};

const ActivityCard = ({ activities }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 h-full">
      <h3 className="text-lg font-medium text-gray-800 mb-4">Today Activity</h3>
      <div className="space-y-4 min-h-72 overflow-hidden overflow-y-auto h-full">
        {activities.map((activity, index) => (
          <>
            <ActivityItem
              key={index++}
              status={"Logged In at"}
              time={dayjs(activity.loginTime).format("HH:mm:ss")}
            />
            <ActivityItem
              key={index++}
              status={"Logged Out at"}
              time={dayjs(activity.logoutTime).format("HH:mm:ss")}
            />
          </>
        ))}
      </div>
    </div>
  );
};

export default ActivityCard;
