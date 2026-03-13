import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { redisService } from "../../infrastructure/external-services/RedisService";

export interface AuthRequest extends Request {
  user?: { userId: string; email: string };
}

export const authMiddleware = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ success: false, message: "Authorization token required" });
  }

  const token = authHeader.split(" ")[1];

  try {
    // Check blacklist (Upstash Redis)
    const isBlacklisted = await redisService.exists(`blacklist:${token}`);
    if (isBlacklisted) {
      return res
        .status(401)
        .json({ success: false, message: "Token has been revoked" });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "fallback-secret",
    ) as {
      userId: string;
      email: string;
    };
    req.user = decoded;
    next();
  } catch (error) {
    return res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
};
