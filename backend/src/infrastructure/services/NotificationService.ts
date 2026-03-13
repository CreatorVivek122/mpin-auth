import { Expo, ExpoPushMessage } from "expo-server-sdk";
import pino from "pino";

const logger = pino({
  transport: {
    target: "pino-pretty",
    options: { localizeTime: true },
  },
});

class NotificationService {
  private expo: Expo;

  constructor() {
    this.expo = new Expo();
  }

  async sendPushNotification(
    pushToken: string,
    title: string,
    body: string,
    data?: any,
  ) {
    if (!Expo.isExpoPushToken(pushToken)) {
      logger.error(`Push token ${pushToken} is not a valid Expo push token`);
      return;
    }

    const messages: ExpoPushMessage[] = [
      {
        to: pushToken,
        sound: "default",
        title,
        body,
        data,
      },
    ];

    try {
      const chunks = this.expo.chunkPushNotifications(messages);
      for (const chunk of chunks) {
        const ticketChunk = await this.expo.sendPushNotificationsAsync(chunk);
        logger.info("Push notification sent successfully", ticketChunk);
      }
    } catch (error) {
      logger.error("Error sending push notification", error);
    }
  }
}

export const notificationService = new NotificationService();
