import SpeedDialActions from "@/components/SpeedDial";
import { Input } from "@/components/ui/input";
import LocalStorageService from "@/utils/localStorage";
import {
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  IdentificationIcon,
} from "@heroicons/react/24/solid";

const Profile = () => {
  const userProfile = LocalStorageService.getUser();
  return (
    <>
      <SpeedDialActions />

      <div className="p-4 sm:p-6 md:p-8 bg-gray-100 min-h-screen">
        <div className="mb-6 text-center">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
            Profile
          </h1>
        </div>
        <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-6">
          {/* Profile Form */}
          <div className="w-full md:w-1/2 bg-white rounded-lg shadow-md p-6">
            {/* Username */}
            <div className="mb-4">
              <label
                htmlFor="username"
                className="flex items-center font-bold text-sm text-gray-700"
              >
                <UserIcon className="w-5 h-5 mr-2 text-gray-500" />
                Username
              </label>
              <Input
                id="username"
                value={userProfile?.name}
                className="bg-gray-200 mt-2"
                placeholder="Agentdruv@gmail.com"
              />
            </div>

            {/* Agent ID */}
            <div className="mb-4">
              <label
                htmlFor="agentId"
                className="flex items-center font-bold text-sm text-gray-700"
              >
                <IdentificationIcon className="w-5 h-5 mr-2 text-gray-500" />
                Agent ID
              </label>
              <Input
                id="agentId"
                value={userProfile?._id}
                className="bg-gray-200 mt-2"
                placeholder="BTPL00569"
              />
            </div>

            {/* Email Address */}
            <div className="mb-4">
              <label
                htmlFor="email"
                className="flex items-center font-bold text-sm text-gray-700"
              >
                <EnvelopeIcon className="w-5 h-5 mr-2 text-gray-500" />
                Email Address
              </label>
              <Input
                id="email"
                value={userProfile?.email}
                className="bg-gray-200 mt-2"
                placeholder="Agentdruv54@gmail.com"
              />
            </div>

            {/* Phone */}
            <div className="mb-4">
              <label
                htmlFor="phone"
                className="flex items-center font-bold text-sm text-gray-700"
              >
                <PhoneIcon className="w-5 h-5 mr-2 text-gray-500" />
                Phone
              </label>
              <Input
                id="phone"
                value={userProfile?.phone}
                className="bg-gray-200 mt-2"
                placeholder="Phone"
              />
            </div>

            {/* Address */}
            <div className="mb-4">
              <label
                htmlFor="address"
                className="flex items-center font-bold text-sm text-gray-700"
              >
                <MapPinIcon className="w-5 h-5 mr-2 text-gray-500" />
                Address
              </label>
              <Input
                id="address"
                className="bg-gray-200 mt-2"
                placeholder="Address"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Profile;
