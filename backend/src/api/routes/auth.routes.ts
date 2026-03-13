import { Router } from "express";
import { GetCurrentUser } from "../../core/use-cases/GetCurrentUser";
import { LoginUser } from "../../core/use-cases/LoginUser";
import { RegisterUser } from "../../core/use-cases/RegisterUser";
import { StorePushToken } from "../../core/use-cases/StorePushToken";
import { UpdateProfile } from "../../core/use-cases/UpdateProfile";
import { MongoUserRepository } from "../../infrastructure/repositories/MongoUserRepository";
import { AuthController } from "../controllers/AuthController";
import { authMiddleware } from "../middlewares/auth.middleware";

const router = Router();

// Dependency Injection
const userRepository = new MongoUserRepository();
const registerUser = new RegisterUser(userRepository);
const loginUser = new LoginUser(userRepository);
const getCurrentUser = new GetCurrentUser(userRepository);
const updateProfile = new UpdateProfile(userRepository);
const storePushToken = new StorePushToken(userRepository);
const authController = new AuthController(
  registerUser,
  loginUser,
  getCurrentUser,
  updateProfile,
  storePushToken,
);

router.post("/register", (req, res) => authController.register(req, res));
router.post("/login", (req, res) => authController.login(req, res));
router.post("/logout", (req, res) => authController.logout(req, res));
router.get("/me", authMiddleware, (req, res) => authController.me(req, res));
router.put("/me", authMiddleware, (req, res) =>
  authController.updateProfile(req, res),
);
router.post("/push-token", authMiddleware, (req, res) =>
  authController.storePushToken(req, res),
);

export default router;
