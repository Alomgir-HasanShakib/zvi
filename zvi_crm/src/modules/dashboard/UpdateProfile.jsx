import React, { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { toast, Toaster } from "react-hot-toast"; // Toast notifications
import {
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  IdentificationIcon,
  LockClosedIcon,
  GlobeAltIcon,
  BriefcaseIcon,
} from "@heroicons/react/24/solid";
import { handleApiError, userService } from "@/axios/axios";
import { useNavigate, useParams } from "react-router-dom";

const UpdateProfile = () => {
  const [userList, setUserList] = useState(null);
  const { _id } = useParams();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [callerId, setCallerId] = useState("");
  const [agentNumber, setAgentNumber] = useState("");
  const [preferredLanguage, setPreferredLanguage] = useState("English");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const getUserById = async () => {
      try {
        const result = await userService.getSingleUser(_id);
        if (result?.success) {
          setUserList(result?.data);
        }
      } catch (error) {
        handleApiError(error);
      }
    };
    getUserById();
  }, [_id]);

  useEffect(() => {
    if (userList) {
      setUsername(userList?.name || "");
      setPhone(userList?.phone || "");
      setRole(userList?.role || "");
      setPreferredLanguage(userList?.preferredLanguage || "English");
      setCallerId(userList?.callerId || "");
      setAgentNumber(userList?.agentNumber || "");
    }
  }, [userList]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const updatedData = {
      _id,
      name: username,
      phone,
      role,
      password: password || undefined,
      preferredLanguage,
      callerId,
      agentNumber,
    };

    try {
      const result = await userService.updateProfile(updatedData);
      if (result?.success) {
        toast.success("Profile updated successfully!");
        navigate("/manage-user");
      } else {
        toast.error(result?.message || "Failed to update profile.");
      }
    } catch (error) {
      toast.error(error?.message || "An error occurred while updating.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 bg-gray-100 min-h-screen">
      <div className="mb-6 text-center">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
          Edit User
        </h1>
      </div>
      <div className="flex flex-col md:flex-row items-center md:items-start justify-center gap-6">
        <div className="w-full md:w-1/2 bg-white rounded-lg shadow-md p-6">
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
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-2"
              placeholder="Enter your username"
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="agentId"
              className="flex items-center font-bold text-sm text-gray-700"
            >
              <IdentificationIcon className="w-5 h-5 mr-2 text-gray-500" />
              ID
            </label>
            <Input
              id="agentId"
              value={userList?._id}
              className="bg-gray-200 mt-2"
              readOnly
              disabled
            />
          </div>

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
              value={userList?.email}
              className="bg-gray-200 mt-2"
              readOnly
              disabled
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="role"
              className="flex items-center font-bold text-sm text-gray-700"
            >
              <BriefcaseIcon className="w-5 h-5 mr-2 text-gray-500" />
              Role
            </label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="" disabled>
                Select a role
              </option>
              <option value="superadmin">Super Admin</option>
              <option value="admin">Admin</option>
              <option value="audit">Audit</option>
              <option value="superaudit">Super Audit</option>
              <option value="agent">Agent</option>
              <option value="feedback">Feedback</option>
            </select>
          </div>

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
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-2"
              placeholder="Enter your phone number"
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="password"
              className="flex items-center font-bold text-sm text-gray-700"
            >
              <LockClosedIcon className="w-5 h-5 mr-2 text-gray-500" />
              Password
            </label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2"
              placeholder="Enter new password"
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="agentNumber"
              className="font-bold text-sm text-gray-700"
            >
              smartflo Agent Number
            </label>
            <Input
              className="w-full rounded border-gray-300 p-2 border focus:ring focus:ring-blue-300 focus:outline-none"
              id="agentNumber"
              required
              value={agentNumber}
              onChange={(e) => setAgentNumber(e.target.value)}
              placeholder="Enter agentNumber"
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="callerId"
              className="font-bold text-sm text-gray-700"
            >
              smartflo Caller Id
            </label>
            <Input
              className="w-full rounded border-gray-300 p-2 border focus:ring focus:ring-blue-300 focus:outline-none"
              id="callerId"
              required
              value={callerId}              
              onChange={(e) => setCallerId(e.target.value)}
              placeholder="Enter callerId"
            />
          </div>

          <div className="mb-4">
            <label
              htmlFor="language"
              className="flex items-center font-bold text-sm text-gray-700"
            >
              <GlobeAltIcon className="w-5 h-5 mr-2 text-gray-500" />
              Preferred Language
            </label>
            <Input
              id="language"
              value={preferredLanguage}
              onChange={(e) => setPreferredLanguage(e.target.value)}
              className="mt-2"
              placeholder="Enter preferred language"
            />
          </div>

          <div className="mt-6">
            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`w-full py-2 px-4 font-semibold rounded-md shadow-md focus:outline-none ${
                loading
                  ? "bg-gray-400 text-gray-800 cursor-not-allowed"
                  : "bg-indigo-600 text-white hover:bg-indigo-700"
              }`}
            >
              {loading ? "Updating..." : "Update Profile"}
            </button>
          </div>
        </div>
      </div>
      <Toaster />
    </div>
  );
};

export default UpdateProfile;
