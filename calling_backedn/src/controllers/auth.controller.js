import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import Session from "../models/session.model.js";
import { successResponse, errorResponse } from "../utils/response.js";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "18h",
  });
};

export const login = async (req, res) => {
  try {
    const { email, phone, password } = req.body;

    if (!((email || phone) && password)) {
      return errorResponse(res, "Please provide email/phone and password", 400);
    }

    const query = email ? { email } : { phone };
    query.deleted = false;

    const user = await User.findOne(query).select("+password");

    if (!user || !(await user.matchPassword(password))) {
      return errorResponse(res, "Invalid credentials", 401);
    }

    const session = await Session.create({
      user: user._id,
      loginTime: new Date(),
    });

    const token = generateToken(user._id);

    successResponse(res, {
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (error) {
    errorResponse(res, error.message);
  }
};

export const logout = async (req, res) => {
  try {
    const session = await Session.findOne({
      user: req.user._id,
      logoutTime: null,
    }).sort("-loginTime");

    if (session) {
      //   session.logoutTime = new Date();
      session.logoutTime = new Date().toISOString();
      session.totalWorkDuration = session.logoutTime - session.loginTime;
      await session.save();
    }

    successResponse(res, null, "Logged out successfully");
  } catch (error) {
    errorResponse(res, error.message);
  }
};
