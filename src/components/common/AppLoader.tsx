import React from "react";
import { ActivityIndicator, Text, View } from "react-native";

interface Props {
  message?: string;
  transparent?: boolean;
}

export const AppLoader: React.FC<Props> = ({
  message,
  transparent = false,
}) => {
  return (
    <View
      className={`flex-1 justify-center items-center ${transparent ? "bg-transparent" : "bg-white"}`}
      style={
        transparent
          ? {
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 999,
            }
          : {}
      }
    >
      <View className="bg-slate-800/80 p-6 rounded-2xl items-center shadow-lg">
        <ActivityIndicator size="large" color="#ffffff" />
        {message && (
          <Text className="text-white font-medium mt-4">{message}</Text>
        )}
      </View>
    </View>
  );
};
