export class ChatMessage {
  constructor(
    public readonly id: string,
    public readonly senderId: string,
    public readonly recipientId: string,
    public readonly content: string,
    public readonly timestamp: Date = new Date(),
    public readonly isRead: boolean = false,
  ) {}
}
