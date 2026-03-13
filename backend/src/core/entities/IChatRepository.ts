import { ChatMessage } from "../entities/ChatMessage";

export interface IChatRepository {
  save(message: ChatMessage): Promise<ChatMessage>;
  getConversation(user1Id: string, user2Id: string): Promise<ChatMessage[]>;
  markAsRead(messageId: string): Promise<void>;
}
