import express from "express";
import {
  createUser,
  getProfile,
  deleteUser,
  updateUser,
  getUserList,
  updateProfile,
  getUser,
  getCallingAgents,
  getFieldAgents,
} from "../controllers/user.controller.js";
import { protect, authorize } from "../middleware/auth.js";

const router = express.Router();

router.get("/profile", protect, getProfile);
router.post("/profile", protect, updateProfile);
router.get("/", protect, authorize("superadmin", "admin"), getUserList);
router.get("/agents/calling", protect, getCallingAgents);
router.get("/agents/field", protect, getFieldAgents);
router.get("/:_id", protect, authorize("superadmin", "admin"), getUser);
router.post("/", protect, authorize("superadmin", "admin"), createUser);
router.patch("/:_id", protect, authorize("superadmin", "admin"), updateUser);
router.delete("/:_id", protect, authorize("superadmin", "admin"), deleteUser);

// router.post('/', createUser); //! create user for manual by developer only

export default router;
