import bcrypt from "bcryptjs";
import { IUserRepository } from "../entities/IUserRepository";
import { User } from "../entities/User";

export class RegisterUser {
  constructor(private userRepository: IUserRepository) {}

  async execute(data: {
    email: string;
    password: string;
    name?: string;
  }): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new Error("User already exists");
    }

    const passwordHash = await bcrypt.hash(data.password, 12);
    const user = User.create({
      email: data.email,
      passwordHash,
      name: data.name,
    });

    return await this.userRepository.save(user);
  }
}
