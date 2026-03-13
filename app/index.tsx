import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { useAuthStore } from "../src/features/auth/store/useAuthStore";

import { useNotifications } from "../src/features/auth/hooks/useNotifications";

export default function Index() {
  const router = useRouter();
  const { isAuthenticated, initialize } = useAuthStore();

  useNotifications();

  useEffect(() => {
    initialize();
  }, [initialize]);

  return (
    <View className="flex-1 justify-center items-center bg-white p-6">
      <Text className="text-4xl font-extrabold text-blue-600 mb-2">
        MPIN Auth
      </Text>
      <Text className="text-slate-500 text-center mb-10 text-lg">
        Production-ready scalable mobile authentication architecture.
      </Text>

      {isAuthenticated ? (
        <TouchableOpacity
          onPress={() => router.push("/(tabs)")}
          className="bg-blue-600 px-8 py-4 rounded-full shadow-lg"
        >
          <Text className="text-white font-bold text-lg">Go to Dashboard</Text>
        </TouchableOpacity>
      ) : (
        <View className="space-y-4 gap-4 w-full">
          <TouchableOpacity
            onPress={() => router.push("/login")}
            className="bg-blue-600 p-4 rounded-xl items-center shadow-md"
          >
            <Text className="text-white font-semibold text-lg">Sign In</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/register")}
            className="bg-white border border-blue-600 p-4 rounded-xl items-center"
          >
            <Text className="text-blue-600 font-semibold text-lg">
              Create Account
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
