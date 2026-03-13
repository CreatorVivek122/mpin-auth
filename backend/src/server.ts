import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import helmet from "helmet";
import pino from "pino";

// Routes
import authRoutes from "./api/routes/auth.routes";

import http from "http";
import { Server } from "socket.io";

import { socketAuthMiddleware } from "./api/middlewares/socket.middleware";
import { SendMessage } from "./core/use-cases/SendMessage";
import { MongoChatRepository } from "./infrastructure/repositories/MongoChatRepository";
import { MongoUserRepository } from "./infrastructure/repositories/MongoUserRepository";

// Load env vars
dotenv.config();

const logger = pino({
  transport: {
    target: "pino-pretty",
    options: { localizeTime: true },
  },
});

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);

const chatRepository = new MongoChatRepository();
const userRepository = new MongoUserRepository(); // Re-use already created if available, or create new
const sendMessageUseCase = new SendMessage(chatRepository, userRepository);

// Socket.io connection handling
io.use(socketAuthMiddleware);

io.on("connection", (socket) => {
  const userId = (socket as any).user.userId;
  logger.info(`🔌 User connected: ${userId} (${socket.id})`);

  // Join a private room for this user
  socket.join(userId);

  socket.on(
    "send_message",
    async (data: { recipientId: string; content: string }) => {
      try {
        const message = await sendMessageUseCase.execute({
          senderId: userId,
          recipientId: data.recipientId,
          content: data.content,
        });

        // Emit to recipient's private room
        io.to(data.recipientId).emit("new_message", message);

        // Emit back to sender
        socket.emit("message_sent", message);
      } catch (error: any) {
        socket.emit("error", { message: error.message });
      }
    },
  );

  socket.on("disconnect", () => {
    logger.info(`🔌 User disconnected: ${userId}`);
  });
});

// Health Check
app.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

server.listen(PORT, () => {
  logger.info(`🚀 Server running on port ${PORT}`);
});
