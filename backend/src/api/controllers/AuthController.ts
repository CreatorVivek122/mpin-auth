import { Request, Response } from "express";
import { GetCurrentUser } from "../../core/use-cases/GetCurrentUser";
import { LoginUser } from "../../core/use-cases/LoginUser";
import { RegisterUser } from "../../core/use-cases/RegisterUser";
import { StorePushToken } from "../../core/use-cases/StorePushToken";
import { UpdateProfile } from "../../core/use-cases/UpdateProfile";
import {
  loginSchema,
  registerSchema,
} from "../../shared/validators/auth.validator";

export class AuthController {
  constructor(
    private registerUser: RegisterUser,
    private loginUser: LoginUser,
    private getCurrentUser: GetCurrentUser,
    private updateProfileUseCase: UpdateProfile,
    private storePushTokenUseCase: StorePushToken,
  ) {}

  async register(req: Request, res: Response) {
    try {
      const validated = registerSchema.parse(req.body);
      const user = await this.registerUser.execute(validated);
      res
        .status(201)
        .json({ success: true, data: { id: user.id, email: user.email } });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const validated = loginSchema.parse(req.body);
      const { user, token } = await this.loginUser.execute(validated);
      res.json({
        success: true,
        data: { user: { id: user.id, email: user.email }, token },
      });
    } catch (error: any) {
      res.status(401).json({ success: false, message: error.message });
    }
  }

  async logout(req: Request, res: Response) {
    try {
      const authHeader = req.headers.authorization;
      if (authHeader && authHeader.startsWith("Bearer ")) {
        const token = authHeader.split(" ")[1];
        // Blacklist for 1 hour (same as JWT expiry)
        await (req as any).redisService.set(`blacklist:${token}`, "true", 3600);
      }
      res.json({ success: true, message: "Logged out successfully" });
    } catch (error: any) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  async me(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const user = await this.getCurrentUser.execute(userId);
      res.json({
        success: true,
        data: { id: user.id, email: user.email, name: user.name },
      });
    } catch (error: any) {
      res.status(404).json({ success: false, message: error.message });
    }
  }

  async updateProfile(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const user = await this.updateProfileUseCase.execute(userId, req.body);
      res.json({
        success: true,
        data: { id: user.id, email: user.email, name: user.name },
      });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  async storePushToken(req: Request, res: Response) {
    try {
      const userId = (req as any).user.userId;
      const { pushToken } = req.body;
      if (!pushToken) {
        return res
          .status(400)
          .json({ success: false, message: "Push token is required" });
      }
      await this.storePushTokenUseCase.execute(userId, pushToken);
      res.json({ success: true, message: "Push token stored successfully" });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
}
