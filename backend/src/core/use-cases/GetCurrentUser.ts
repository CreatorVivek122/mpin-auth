import { IUserRepository } from "../entities/IUserRepository";
import { User } from "../entities/User";

export class GetCurrentUser {
  constructor(private userRepository: IUserRepository) {}

  async execute(userId: string): Promise<User> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error("User not found");
    }
    return user;
  }
}
