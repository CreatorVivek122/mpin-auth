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

export const RegisterScreen = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const { register } = useAuth();
  const router = useRouter();

  const handleRegister = () => {
    register.mutate(
      { email, password, name },
      {
        onSuccess: () => {
          router.replace("/login");
        },
      },
    );
  };

  return (
    <View className="flex-1 justify-center p-6 bg-slate-50">
      <Text className="text-3xl font-bold text-slate-900 mb-8">
        Create Account
      </Text>

      <View className="space-y-4 gap-3">
        <TextInput
          placeholder="Full Name"
          value={name}
          onChangeText={setName}
          className="bg-white p-4 rounded-xl border border-slate-200"
        />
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

        {register.isError && (
          <Text className="text-red-500 text-sm">
            {(register.error as any).message}
          </Text>
        )}

        <TouchableOpacity
          onPress={handleRegister}
          disabled={register.isPending}
          className="bg-green-600 p-4 rounded-xl items-center shadow-sm"
        >
          {register.isPending ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white font-semibold text-lg">Register</Text>
          )}
        </TouchableOpacity>
      </View>

      <View className="flex-row justify-center mt-6">
        <Text className="text-slate-600">Already have an account? </Text>
        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text className="text-green-600 font-semibold">Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};
