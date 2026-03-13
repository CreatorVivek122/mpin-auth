import mongoose, { Document, Schema } from "mongoose";

export interface IChatMessageDocument extends Document {
  senderId: mongoose.Types.ObjectId;
  recipientId: mongoose.Types.ObjectId;
  content: string;
  timestamp: Date;
  isRead: boolean;
}

const ChatMessageSchema: Schema = new Schema({
  senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  recipientId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  content: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  isRead: { type: Boolean, default: false },
});

export const ChatMessageModel = mongoose.model<IChatMessageDocument>(
  "ChatMessage",
  ChatMessageSchema,
);
