import { IUserRepository } from "../entities/IUserRepository";
import { User } from "../entities/User";

export class UpdateProfile {
  constructor(private userRepository: IUserRepository) {}

  async execute(userId: string, data: { name?: string }): Promise<User> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }

    const updatedUser = new User(
      user.id,
      user.email,
      user.passwordHash,
      data.name ?? user.name,
      user.pushToken,
      user.createdAt,
      new Date(),
    );

    return await this.userRepository.save(updatedUser);
  }
}
