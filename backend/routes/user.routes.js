import { Router } from "express";
import {
  getCurrentUser,
  loginAdmin,
  loginUser,
  logoutUser,
  registerUser,
} from "../controllers/user.controller.js";
import { authorizeRoles, verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/admin/login").post(loginAdmin);
router.route("/logout").post(verifyJWT, logoutUser);
router.route("/me").get(verifyJWT, getCurrentUser);
router.route("/admin/me").get(verifyJWT, authorizeRoles("admin"), getCurrentUser);

export default router;
