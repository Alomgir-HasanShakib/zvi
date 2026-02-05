import { successResponse, errorResponse } from "../utils/response.js";
import User from "../models/user.model.js";
import Session from "../models/session.model.js";

export const getUserActivityReport = async (req, res) => {
  try {
    const reports = [];

    const query = { deleted: false };
    switch (req.user.role) {
      case "admin":
        query.role = "audit";
        break;
      case "superadmin":
        break;
      default:
        query._id = req.user.id;
    }

    const users = await User.find(query).select("-password");

    const today = new Date();
    today.setHours(0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    for (const user of users) {
      const sessions = await Session.find({
        user: user._id,
        loginTime: { $gte: today, $lt: tomorrow },
      }).sort("-loginTime");

      let checkIn = null,
        checkOut = null,
        lastLogin = null,
        loginDuration = null,
        active = false;

      if (sessions.length) {
        checkIn = sessions[sessions.length - 1].loginTime;
        checkOut = sessions[0].logoutTime || null;
        lastLogin = sessions[0].loginTime;
        loginDuration = (() => {
          const duration = sessions.reduce(
            (total, session) =>
              total + (session.logoutTime - session.loginTime) || 0,
            0
          );
          const hours = Math.floor(duration / (1000 * 60 * 60));
          const minutes = Math.floor(
            (duration % (1000 * 60 * 60)) / (1000 * 60)
          );
          const seconds = Math.floor((duration % (1000 * 60)) / 1000);
          return `${hours.toString().padStart(2, "0")}:${minutes
            .toString()
            .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
        })();

        active = sessions[0].logoutTime ? false : true;
      }

      const report = {
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,

        checkIn,
        checkOut,
        lastLogin,
        loginDuration,
        active,
      };

      const durationKeys = new Set();
      sessions.forEach((session) => {
        session.breaks.forEach((b) => {
          const breakType = b.breakType
            .replaceAll(" ", "_")
            .toLocaleLowerCase();
          const breakTypeDuration = breakType + "_duration",
            breakTypeTimes = breakType + "_times";
          report[breakTypeTimes] = (report[breakTypeTimes] || 0) + 1;
          report[breakTypeDuration] =
            (report[breakTypeDuration] || 0) + b.duration;
          durationKeys.add(breakTypeDuration);
        });
      });

      durationKeys.forEach((key) => {
        const duration = report[key];
        const hours = Math.floor(duration / (1000 * 60 * 60));
        const minutes = Math.floor((duration % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((duration % (1000 * 60)) / 1000);
        report[key] = `${hours.toString().padStart(2, "0")}:${minutes
          .toString()
          .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
      });

      // DEBUG
      // console.log("Report: ", report);
      reports.push(report);
    }

    successResponse(res, reports);
  } catch (error) {
    errorResponse(res, error.message);
  }
};
