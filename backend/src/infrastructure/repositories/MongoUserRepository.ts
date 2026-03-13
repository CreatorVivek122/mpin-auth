import { IUserRepository } from "../../core/entities/IUserRepository";
import { User } from "../../core/entities/User";
import { IUserDocument, UserModel } from "../database/UserModel";

export class MongoUserRepository implements IUserRepository {
  private toEntity(doc: IUserDocument): User {
    return new User(
      doc._id.toString(),
      doc.email,
      doc.passwordHash,
      doc.name,
      doc.pushToken,
      doc.createdAt,
      doc.updatedAt,
    );
  }

  async findByEmail(email: string): Promise<User | null> {
    const userDoc = await UserModel.findOne({ email });
    return userDoc ? this.toEntity(userDoc) : null;
  }

  async findById(id: string): Promise<User | null> {
    const userDoc = await UserModel.findById(id);
    return userDoc ? this.toEntity(userDoc) : null;
  }

  async save(user: User): Promise<User> {
    const userDoc = await UserModel.findOneAndUpdate(
      { email: user.email },
      {
        email: user.email,
        passwordHash: user.passwordHash,
        name: user.name,
        pushToken: user.pushToken,
      },
      { upsert: true, new: true },
    );
    return this.toEntity(userDoc);
  }
}
