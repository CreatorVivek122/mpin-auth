import { Ionicons } from "@expo/vector-icons";
import React, { useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuthStore } from "../../auth/store/useAuthStore";
import { useChat } from "../hooks/useChat";

interface ChatScreenProps {
  recipientId: string;
  recipientEmail: string;
}

export const ChatScreen: React.FC<ChatScreenProps> = ({
  recipientId,
  recipientEmail,
}) => {
  const [text, setText] = useState("");
  const { messages, sendMessage } = useChat(recipientId);
  const { user } = useAuthStore();
  const flatListRef = useRef<FlatList>(null);

  const handleSend = () => {
    if (text.trim()) {
      sendMessage(text);
      setText("");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-slate-50"
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <View className="flex-1">
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 16 }}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
          renderItem={({ item }) => {
            const isMe = item.senderId === user?.id;
            return (
              <View
                className={`mb-4 flex-row ${isMe ? "justify-end" : "justify-start"}`}
              >
                <View
                  className={`max-w-[80%] p-4 rounded-2xl ${
                    isMe
                      ? "bg-blue-600 rounded-tr-none"
                      : "bg-white border border-slate-200 rounded-tl-none shadow-sm"
                  }`}
                >
                  <Text className={isMe ? "text-white" : "text-slate-800"}>
                    {item.content}
                  </Text>
                </View>
              </View>
            );
          }}
        />

        <View className="p-4 bg-white border-t border-slate-200 flex-row items-center space-x-3 gap-3">
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Type a message..."
            className="flex-1 bg-slate-100 p-4 rounded-2xl text-slate-800"
            multiline
          />
          <TouchableOpacity
            onPress={handleSend}
            disabled={!text.trim()}
            className={`w-12 h-12 rounded-full justify-center items-center ${
              text.trim() ? "bg-blue-600" : "bg-slate-200"
            }`}
          >
            <Ionicons name="send" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};
