import moment from "moment";
import Session from "../models/session.model.js";
import { successResponse, errorResponse } from "../utils/response.js";
import mongoose from "mongoose";

export const getSessions = async (req, res) => {
  try {
    const today = new Date();
    const startOfDay = moment(today).format("YYYY-MM-DD");

    const sessions = await Session.aggregate([
      {
        $match: {
          user: new mongoose.Types.ObjectId(req.user.id),
          loginTime: {
            $gte: new Date(startOfDay),
            $lt: new Date(moment(today).add(1, "day").format("YYYY-MM-DD")),
          },
        },
      },
      { $sort: { createdAt: -1 } },
    ]);
    successResponse(res, sessions);
  } catch (error) {
    errorResponse(res, error.message);
  }
};

export const startBreak = async (req, res) => {
  try {
    const { breakType } = req.body;
    if (!breakType) return errorResponse(res, "Break type is required", 400);

    const session = await Session.findOne({
      user: req.user.id,
      logoutTime: null,
    }).sort("-loginTime");

    if (!session) {
      return errorResponse(res, "No active session found", 400);
    }

    session.breaks.push({
      breakType,
      startTime: new Date(),
    });
    await session.save();

    successResponse(res, session, "Break started successfully");
  } catch (error) {
    errorResponse(res, error.message);
  }
};

export const endBreak = async (req, res) => {
  try {
    const session = await Session.findOne({
      user: req.user.id,
      logoutTime: null,
    }).sort("-loginTime");

    if (!session) {
      return errorResponse(res, "No active session found", 400);
    }

    const currentBreak = session.breaks[session.breaks.length - 1];
    if (!currentBreak || currentBreak.endTime) {
      return errorResponse(res, "No active break found", 400);
    }

    currentBreak.endTime = new Date();
    currentBreak.duration = currentBreak.endTime - currentBreak.startTime;

    session.totalBreakDuration = session.breaks.reduce(
      (total, break_) => total + (break_.duration || 0),
      0
    );

    await session.save();
    successResponse(res, session, "Break ended successfully");
  } catch (error) {
    errorResponse(res, error.message);
  }
};
