import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";
import { io, Socket } from "socket.io-client";

// In production, this would be an environment variable
// For local development on Android emulator, use 10.0.2.2
const SOCKET_URL =
  Platform.OS === "android" ? "http://10.0.2.2:3000" : "http://localhost:3000";

class SocketService {
  private socket: Socket | null = null;

  async connect() {
    if (this.socket?.connected) return;

    const token = await SecureStore.getItemAsync("auth_token");

    this.socket = io(SOCKET_URL, {
      auth: { token },
      transports: ["websocket"],
    });

    this.socket.on("connect", () => {
      console.log("🔌 Connected to socket server");
    });

    this.socket.on("connect_error", (error) => {
      console.error("🔌 Socket connection error:", error.message);
    });
  }

  disconnect() {
    this.socket?.disconnect();
    this.socket = null;
  }

  on(event: string, callback: (...args: any[]) => void) {
    this.socket?.on(event, callback);
  }

  off(event: string) {
    this.socket?.off(event);
  }

  emit(event: string, data: any) {
    this.socket?.emit(event, data);
  }

  get isConnected() {
    return this.socket?.connected || false;
  }
}

export const socketService = new SocketService();
