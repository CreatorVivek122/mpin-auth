import { useCallback, useEffect, useState } from "react";
import { analyticsService } from "../../../services/analytics.service";
import { socketService } from "../../../services/socket.service";
import { Message } from "../types/chat.types";

export const useChat = (recipientId?: string) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const initSocket = async () => {
      await socketService.connect();
      setIsConnected(socketService.isConnected);
    };

    initSocket();

    socketService.on("new_message", (message: Message) => {
      if (
        recipientId &&
        (message.senderId === recipientId ||
          message.recipientId === recipientId)
      ) {
        setMessages((prev) => [...prev, message]);
      }
    });

    socketService.on("message_sent", (message: Message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => {
      socketService.off("new_message");
      socketService.off("message_sent");
    };
  }, [recipientId]);

  const sendMessage = useCallback(
    (content: string) => {
      if (!recipientId) return;
      socketService.emit("send_message", { recipientId, content });
      analyticsService.track("chat_message_sent", { recipientId });
    },
    [recipientId],
  );

  return {
    messages,
    isConnected,
    sendMessage,
  };
};
