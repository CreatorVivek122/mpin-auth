import { useEffect } from "react";
import {
  registerForPushNotificationsAsync,
  setupNotificationHandlers,
} from "../../../services/notification.service";
import { authApi } from "../api/auth.api";
import { useAuthStore } from "../store/useAuthStore";

export const useNotifications = () => {
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (!isAuthenticated) return;

    const setup = async () => {
      try {
        setupNotificationHandlers();
        const token = await registerForPushNotificationsAsync();
        if (token) {
          await authApi.storePushToken(token);
          console.log("Push token registered successfully");
        }
      } catch (error) {
        console.error("Notification setup error:", error);
      }
    };

    setup();
  }, [isAuthenticated]);
};
