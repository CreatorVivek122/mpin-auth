import mongoose, { Document, Schema } from "mongoose";

export interface IUserDocument extends Document {
  email: string;
  passwordHash: string;
  name?: string;
  pushToken?: string;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema = new Schema(
  {
    email: { type: String, required: true, unique: true, index: true },
    passwordHash: { type: String, required: true },
    name: { type: String },
    pushToken: { type: String },
  },
  { timestamps: true },
);

export const UserModel = mongoose.model<IUserDocument>("User", UserSchema);
