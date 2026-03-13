import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { IUserRepository } from "../entities/IUserRepository";
import { User } from "../entities/User";

export class LoginUser {
  constructor(private userRepository: IUserRepository) {}

  async execute(data: {
    email: string;
    password: string;
  }): Promise<{ user: User; token: string }> {
    const user = await this.userRepository.findByEmail(data.email);
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isPasswordMatch = await bcrypt.compare(
      data.password,
      user.passwordHash,
    );
    if (!isPasswordMatch) {
      throw new Error("Invalid credentials");
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET || "fallback-secret",
      { expiresIn: "1h" },
    );

    return { user, token };
  }
}
