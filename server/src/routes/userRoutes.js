import { Router} from "express";
import {
  getUsers,
  getUser,
  updateUser,
  deleteUser,
} from "../controllers/userController.js";

import { protect, authorize } from "../middleware/authMiddleware.js";

const userRouter = Router();

// View Users
userRouter.get("/", protect, authorize("super_admin", "admin"), getUsers);

// View Single User
userRouter.get("/:id", protect, authorize("super_admin", "admin"), getUser);

// Edit User (Super Admin)
userRouter.put("/:id", protect, authorize("super_admin"), updateUser);

// Delete User (Super Admin)
userRouter.delete("/:id", protect, authorize("super_admin"), deleteUser);

export default userRouter;
