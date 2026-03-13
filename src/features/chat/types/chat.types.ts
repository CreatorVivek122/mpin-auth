export interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

export interface ChatState {
  messages: Message[];
  isConnected: boolean;
}
