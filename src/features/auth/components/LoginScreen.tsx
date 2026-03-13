import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "../hooks/useAuth";

export const LoginScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = () => {
    login.mutate(
      { email, password },
      {
        onSuccess: () => {
          router.replace("/(tabs)");
        },
      },
    );
  };

  return (
    <View className="flex-1 justify-center p-6 bg-slate-50">
      <Text className="text-3xl font-bold text-slate-900 mb-8">
        Welcome Back
      </Text>

      <View className="space-y-4 gap-2">
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          className="bg-white p-4 rounded-xl border border-slate-200"
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          className="bg-white p-4 rounded-xl border border-slate-200"
          secureTextEntry
        />

        {login.isError && (
          <Text className="text-red-500 text-sm">
            {(login.error as any).message}
          </Text>
        )}

        <TouchableOpacity
          onPress={handleLogin}
          disabled={login.isPending}
          className="bg-blue-600 p-4 rounded-xl items-center shadow-sm"
        >
          {login.isPending ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-semibold text-lg">Login</Text>
          )}
        </TouchableOpacity>
      </View>

      <View className="flex-row justify-center mt-6">
        <Text className="text-slate-600">Don't have an account? </Text>
        <TouchableOpacity onPress={() => router.push("/register")}>
          <Text className="text-blue-600 font-semibold">Register</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
