import { Router } from "express";
import { register, login, isAuth, logout } from "../controllers/userController.js";
import authUser from "../middlewares/authUser.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/is-auth", authUser,isAuth);
router.get("/logout",authUser, logout);

export default router;
