import mongoose from "mongoose";
import { ChatMessage } from "../../core/entities/ChatMessage";
import { IChatRepository } from "../../core/entities/IChatRepository";
import {
  ChatMessageModel,
  IChatMessageDocument,
} from "../database/ChatMessageModel";

export class MongoChatRepository implements IChatRepository {
  private toEntity(doc: IChatMessageDocument): ChatMessage {
    return new ChatMessage(
      doc._id.toString(),
      doc.senderId.toString(),
      doc.recipientId.toString(),
      doc.content,
      doc.timestamp,
      doc.isRead,
    );
  }

  async save(message: ChatMessage): Promise<ChatMessage> {
    const doc = await ChatMessageModel.create({
      senderId: new mongoose.Types.ObjectId(message.senderId),
      recipientId: new mongoose.Types.ObjectId(message.recipientId),
      content: message.content,
      timestamp: message.timestamp,
      isRead: message.isRead,
    });
    return this.toEntity(doc);
  }

  async getConversation(
    user1Id: string,
    user2Id: string,
  ): Promise<ChatMessage[]> {
    const docs = await ChatMessageModel.find({
      $or: [
        { senderId: user1Id, recipientId: user2Id },
        { senderId: user2Id, recipientId: user1Id },
      ],
    }).sort({ timestamp: 1 });

    return docs.map((doc) => this.toEntity(doc));
  }

  async markAsRead(messageId: string): Promise<void> {
    await ChatMessageModel.findByIdAndUpdate(messageId, { isRead: true });
  }
}
