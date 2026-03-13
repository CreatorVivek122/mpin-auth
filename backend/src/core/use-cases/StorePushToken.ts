import { IUserRepository } from "../entities/IUserRepository";
import { User } from "../entities/User";

export class StorePushToken {
  constructor(private userRepository: IUserRepository) {}

  async execute(userId: string, pushToken: string): Promise<void> {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new Error("User not found");
    }

    const updatedUser = new User(
      user.id,
      user.email,
      user.passwordHash,
      user.name,
      pushToken,
      user.createdAt,
      new Date(),
    );

    await this.userRepository.save(updatedUser);
  }
}
