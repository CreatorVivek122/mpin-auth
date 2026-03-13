import { Text, View } from "react-native";

export default function DashboardScreen() {
  return (
    <View className="flex-1 justify-center items-center bg-slate-50 p-6">
      <View className="bg-white p-8 rounded-3xl shadow-sm w-full items-center">
        <Text className="text-2xl font-bold text-slate-800 mb-2">
          Dashboard
        </Text>
        <Text className="text-slate-500 text-center">
          Welcome to your secure mobile application. This is a production-ready
          dashboard.
        </Text>
      </View>
    </View>
  );
}
