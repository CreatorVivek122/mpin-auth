export class User {
  constructor(
    public readonly id: string,
    public readonly email: string,
    public readonly passwordHash: string,
    public readonly name?: string,
    public readonly pushToken?: string,
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt: Date = new Date(),
  ) {}

  public static create(data: {
    id?: string;
    email: string;
    passwordHash: string;
    name?: string;
    pushToken?: string;
  }): User {
    return new User(
      data.id || "",
      data.email,
      data.passwordHash,
      data.name,
      data.pushToken,
    );
  }
}
