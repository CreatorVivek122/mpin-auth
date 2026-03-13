import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuthStore } from "../../src/features/auth/store/useAuthStore";
import { useProfile } from "../../src/features/profile/hooks/useProfile";
import { useUpdateProfile } from "../../src/features/profile/hooks/useUpdateProfile";

export default function ProfileScreen() {
  const { user: authUser, logout } = useAuthStore();
  const { data: profileResponse, isLoading, error } = useProfile();
  const updateProfile = useUpdateProfile();
  const router = useRouter();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");

  const user = profileResponse?.data || authUser;

  useEffect(() => {
    if (user?.name) {
      setName(user.name);
    }
  }, [user]);

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await logout();
          router.replace("/login");
        },
      },
    ]);
  };

  const handleUpdate = () => {
    updateProfile.mutate(
      { name },
      {
        onSuccess: () => {
          setIsEditing(false);
          Alert.alert("Success", "Profile updated successfully");
        },
      },
    );
  };

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-slate-50">
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-slate-50 p-6">
      <View className="bg-white p-6 rounded-3xl shadow-sm mb-6 items-center">
        <View className="w-24 h-24 bg-blue-100 rounded-full justify-center items-center mb-4">
          <Ionicons name="person" size={48} color="#2563eb" />
        </View>

        {isEditing ? (
          <View className="w-full space-y-4">
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center text-lg"
            />
            <View className="flex-row space-x-2">
              <TouchableOpacity
                onPress={handleUpdate}
                disabled={updateProfile.isPending}
                className="flex-1 bg-blue-600 p-3 rounded-xl items-center"
              >
                {updateProfile.isPending ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text className="text-white font-bold">Save</Text>
                )}
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setIsEditing(false)}
                className="flex-1 bg-slate-100 p-3 rounded-xl items-center"
              >
                <Text className="text-slate-600 font-bold">Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <>
            <View className="flex-row items-center mb-1">
              <Text className="text-xl font-bold text-slate-800 mr-2">
                {user?.name || "Guest"}
              </Text>
              <TouchableOpacity onPress={() => setIsEditing(true)}>
                <Ionicons name="create-outline" size={18} color="#64748b" />
              </TouchableOpacity>
            </View>
            <Text className="text-slate-500">{user?.email}</Text>
            <View className="mt-4 px-4 py-1 bg-green-100 rounded-full">
              <Text className="text-green-700 text-xs font-bold uppercase">
                Authenticated
              </Text>
            </View>
          </>
        )}
      </View>

      <TouchableOpacity
        onPress={handleLogout}
        className="bg-red-50 p-4 rounded-2xl flex-row items-center justify-center border border-red-100"
      >
        <Ionicons name="log-out-outline" size={20} color="#ef4444" />
        <Text className="text-red-500 font-semibold text-lg ml-2">Logout</Text>
      </TouchableOpacity>

      {error && (
        <Text className="text-red-500 text-center mt-4">
          Error: {(error as any).message}
        </Text>
      )}
    </View>
  );
}
