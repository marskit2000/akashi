import { ClerkLoaded, ClerkProvider, useAuth } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { Text, View } from "react-native";

import { useGuidanceStore } from "@/store/useGuidanceStore";

import "@/global.css";

const publishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

function RootNavigator() {
  const { isSignedIn } = useAuth();
  const ensureJoined = useGuidanceStore((state) => state.ensureJoined);

  useEffect(() => {
    ensureJoined();
  }, [ensureJoined]);

  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#0b0a1a" } }}>
      <Stack.Protected guard={isSignedIn === true}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
      <Stack.Protected guard={isSignedIn !== true}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  if (publishableKey === undefined) {
    return (
      <View className="flex-1 items-center justify-center bg-ink px-8">
        <Text className="text-center text-lg text-parchment">
          Missing EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY
        </Text>
        <Text className="mt-3 text-center text-sm text-mist">
          Copy .env.example to .env and add your Clerk publishable key, then restart the app.
        </Text>
      </View>
    );
  }

  return (
    <ClerkProvider publishableKey={publishableKey} tokenCache={tokenCache}>
      <ClerkLoaded>
        <StatusBar style="light" />
        <RootNavigator />
      </ClerkLoaded>
    </ClerkProvider>
  );
}
