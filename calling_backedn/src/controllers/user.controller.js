import User from "../models/user.model.js";
import logger from "../utils/logger.js";
import { successResponse, errorResponse } from "../utils/response.js";

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    successResponse(res, user, "Profile get successfully");
  } catch (error) {
    errorResponse(res, error.message);
  }
};

export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    user.password = req.body.password;
    user.name = req.body.name;
    await user.save();
    user.password = undefined;
    successResponse(res, user, "Profile updated successfully");
  } catch (error) {
    errorResponse(res, error.message);
  }
};

export const getUserList = async (req, res) => {
  try {
    const query = { deleted: false };

    switch (req.user.role) {
      case "admin":
        query.role = { $in: ["calling", "whatsapp", "fieldteam"] };
        break;
      case "superadmin":
        break;
      default:
        throw new Error("Not authorized to fetch user list");
    }

    const users = await User.find(query).select("-password");
    successResponse(res, users);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

export const getUser = async (req, res) => {
  try {
    const { _id } = req.params;
    const query = { _id, deleted: false };

    switch (req.user.role) {
      case "admin":
        query.role = { $in: ["calling", "whatsapp", "fieldteam"] };
        break;
      case "superadmin":
        break;
      default:
        throw new Error("Not authorized to fetch user");
    }

    const user = await User.findOne(query).select("-password");
    successResponse(res, user);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

export const createUser = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      password,
      role,
      assignedStates,
      callerId,
      agentNumber,
    } = req.body;

    if (
      !["superadmin", "admin", "calling", "whatsapp", "fieldteam"].includes(
        role
      )
    ) {
      return errorResponse(res, "Invalid role", 400);
    }
    if (
      ["superadmin", "admin"].includes(role) &&
      req.user.role !== "superadmin"
    ) {
      return errorResponse(res, "Not authorized to create " + role, 403);
    }
    if (role === "admin" && req.user.role !== "superadmin") {
      return errorResponse(res, "Not authorized to create admin", 403);
    }

    const user = await User.create({
      name,
      email,
      phone,
      password,
      role,
      assignedStates,
      callerId,
      agentNumber,
    });

    user.password = undefined;

    successResponse(res, user, "User created successfully");
  } catch (error) {
    errorResponse(res, error.message);
  }
};

export const updateUser = async (req, res) => {
  try {
    const { _id } = req.params;
    const {
      name,
      email,
      phone,
      password,
      role,
      assignedStates,
      callerId,
      agentNumber,
    } = req.body;

    const user = await User.findOne({ _id, deleted: false });
    if (!user) return errorResponse(res, "User not found", 404);

    if (
      !["superadmin", "admin", "calling", "whatsapp", "fieldteam"].includes(
        user.role
      )
    ) {
      return errorResponse(res, "Invalid role", 400);
    }
    if (
      ["superadmin", "admin"].includes(user.role) &&
      req.user.role !== "superadmin"
    ) {
      return errorResponse(res, "Not authorized to update " + user.role, 403);
    }
    if (role === "admin" && req.user.role !== "superadmin") {
      return errorResponse(res, "Not authorized to update admin", 403);
    }

    user.name = name || user.name;
    user.email = email || user.email;
    user.phone = phone || user.phone;
    if (password) user.password = password;
    user.role = role || user.role;
    user.assignedStates = assignedStates || user.assignedStates;
    user.callerId = callerId || user.callerId;
    user.agentNumber = agentNumber || user.agentNumber;

    await user.save();
    user.password = undefined;
    successResponse(res, user, "User updated successfully");
  } catch (error) {
    errorResponse(res, error.message);
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { _id } = req.params;
    console.log(_id);
    const user = await User.findOne({ _id, deleted: false });
    if (!user) return errorResponse(res, "User not found", 404);

    if (
      ["superadmin", "admin"].includes(user.role) &&
      req.user.role !== "superadmin"
    ) {
      return errorResponse(res, "Not authorized to delete " + user.role, 403);
    }
    if (user.role === "admin" && req.user.role !== "superadmin") {
      return errorResponse(res, "Not authorized to delete admin", 403);
    }
    if (user._id === req.user.id) {
      return errorResponse(res, "Can't delete own account.", 403);
    }

    user.deleted = true;
    await user.save();
    successResponse(res, null, "User deleted successfully");
  } catch (error) {
    errorResponse(res, error.message);
  }
};

export const getCallingAgents = async (req, res) => {
  try {
    // authorization
    if (!["admin", "superadmin"].includes(req?.user?.role)) {
      console.log("this is the user role",req.user.role);
      
      return errorResponse(res, "Not authorized to fetch calling agents", 403);
    }

    const agents = await User.find({
      role: "calling",
      deleted: false,
    }).select("-password");

    successResponse(res, agents, "Calling agents fetched successfully");
  } catch (error) {
    errorResponse(res, error.message);
  }
};
export const getFieldAgents = async (req, res) => {
  try {
    // authorization
    if (!["admin", "superadmin"].includes(req?.user?.role)) {
      console.log("this is the user role",req.user.role);
      
      return errorResponse(res, "Not authorized to fetch calling agents", 403);
    }

    const agents = await User.find({
      role: "fieldteam",
      deleted: false,
    }).select("-password");

    successResponse(res, agents, "Calling agents fetched successfully");
  } catch (error) {
    errorResponse(res, error.message);
  }
};
