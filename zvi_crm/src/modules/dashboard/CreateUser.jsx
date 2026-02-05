import { useState } from "react";
import { Input } from "@/components/ui/input";
import toast, { Toaster } from "react-hot-toast";
import useAxiosPublic from "@/hooks/useAxiosPublic";
import { handleApiError, userService } from "@/axios/axios";
import { useNavigate } from "react-router-dom";

const CreateUser = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "calling",
    assignedStates: "",
    preferredLanguage: "english",
    agentNumber: "",
    callerId: "",
  });

  const [loading, setLoading] = useState(false);
  const statesList = [
    "Andhra Pradesh",
    "Assam",
    "Bihar",
    "Chhattisgarh",
    "Delhi",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Jharkhand",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Tamil Nadu",
    "Telangana",
    "Uttar Pradesh",
    "West Bengal",
  ];

  const rolesList = ["superadmin", "admin", "calling", "whatsapp", "fieldteam"];

  const languagesList = [
    "english",
    "hindi",
    "bengali",
    "tamil",
    "telugu",
    "marathi",
    "urdu",
    "gujarati",
    "kannada",
    "malayalam",
    "punjabi",
    "assamese",
  ];

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    try {
      const result = await userService.createUser(formData);
      toast.success(result?.message);
      navigate("/manage-user");
    } catch (error) {
      toast.error(error?.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 md:p-8 bg-gray-100 min-h-screen">
      <div className="mb-6 text-center">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
          Create User
        </h1>
      </div>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center justify-center gap-6"
      >
        <div className="w-full md:w-1/2 bg-white rounded-lg shadow-md p-6">
          {/* Name */}
          <div className="mb-4">
            <label htmlFor="name" className="font-bold text-sm text-gray-700">
              Name
            </label>
            <Input
              className="w-full rounded border-gray-300 p-2 border focus:ring focus:ring-blue-300 focus:outline-none"
              id="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter name"
            />
          </div>

          {/* Email */}
          <div className="mb-4">
            <label htmlFor="email" className="font-bold text-sm text-gray-700">
              Email
            </label>
            <Input
              className="w-full rounded border-gray-300 p-2 border focus:ring focus:ring-blue-300 focus:outline-none"
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label
              htmlFor="password"
              className="font-bold text-sm text-gray-700"
            >
              Password
            </label>
            <Input
              className="w-full rounded border-gray-300 p-2 border focus:ring focus:ring-blue-300 focus:outline-none"
              id="password"
              required
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
            />
          </div>

          {/* Phone */}
          <div className="mb-4">
            <label htmlFor="phone" className="font-bold text-sm text-gray-700">
              Phone
            </label>
            <Input
              className="w-full rounded border-gray-300 p-2 border focus:ring focus:ring-blue-300 focus:outline-none"
              id="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
          </div>

          {/* Role */}
          <div className="mb-4">
            <label htmlFor="role" className="font-bold text-sm text-gray-700">
              Role
            </label>
            <select
              id="role"
              required
              value={formData.role}
              onChange={handleChange}
              className="w-full rounded border-gray-300 p-2 border focus:ring focus:ring-blue-300 focus:outline-none"
            >
              {rolesList.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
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
              value={formData.agentNumber}
              onChange={handleChange}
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
              value={formData.callerId}
              onChange={handleChange}
              placeholder="Enter callerId"
            />
          </div>

          {/* Assigned States */}
          <div className="mb-4">
            <label
              htmlFor="assignedStates"
              className="font-bold text-sm text-gray-700"
            >
              Assigned States
            </label>
            <select
              id="assignedStates"
              required
              value={formData.assignedStates}
              onChange={handleChange}
              className="w-full rounded border-gray-300 p-2 border focus:ring focus:ring-blue-300 focus:outline-none"
            >
              <option value="">Select a state</option>
              {statesList.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>

          {/* Preferred Language */}
          <div className="mb-4">
            <label
              htmlFor="preferredLanguage"
              className="font-bold text-sm text-gray-700"
            >
              Preferred Language
            </label>
            <select
              id="preferredLanguage"
              value={formData.preferredLanguage}
              onChange={handleChange}
              className="w-full rounded border-gray-300 p-2 border focus:ring focus:ring-blue-300 focus:outline-none"
            >
              {languagesList.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full rounded bg-blue-800 py-2 text-sm font-bold text-white hover:bg-blue-700"
            disabled={loading}
          >
            {loading ? "Creating..." : "Create User"}
          </button>
        </div>
      </form>
      <Toaster />
    </div>
  );
};

export default CreateUser;
