import { useSignUp } from "@clerk/clerk-expo";
import { Link } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { AuthField } from "@/components/AuthField";
import { toErrorMessage } from "@/lib/clerkError";

export default function SignUpScreen() {
  const { signUp, setActive, isLoaded } = useSignUp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [pendingVerification, setPendingVerification] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const onSignUp = async () => {
    if (!isLoaded || submitting) {
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await signUp.create({ emailAddress: email, password });
      await signUp.prepareEmailAddressVerification({ strategy: "email_code" });
      setPendingVerification(true);
    } catch (caught) {
      setError(toErrorMessage(caught));
    } finally {
      setSubmitting(false);
    }
  };

  const onVerify = async () => {
    if (!isLoaded || submitting) {
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const attempt = await signUp.attemptEmailAddressVerification({ code });
      if (attempt.status === "complete") {
        await setActive({ session: attempt.createdSessionId });
      } else {
        setError("That code did not work. Please try again.");
      }
    } catch (caught) {
      setError(toErrorMessage(caught));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-ink">
      <View className="flex-1 justify-center px-6">
        <Text className="text-4xl tracking-[6px] text-gold">AKASHI</Text>
        <Text className="mb-10 mt-2 text-sm text-mist">
          {pendingVerification ? "Enter the code we emailed you." : "Create your account."}
        </Text>

        {pendingVerification ? (
          <AuthField
            label="Verification code"
            value={code}
            onChangeText={setCode}
            placeholder="123456"
            keyboardType="number-pad"
          />
        ) : (
          <>
            <AuthField
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="you@example.com"
              keyboardType="email-address"
            />
            <AuthField
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="At least 8 characters"
              secureTextEntry
            />
          </>
        )}

        {error !== null ? <Text className="mb-4 text-sm text-red-400">{error}</Text> : null}

        <Pressable
          className="items-center rounded-full bg-gold py-3 active:opacity-80"
          onPress={() => {
            void (pendingVerification ? onVerify() : onSignUp());
          }}
        >
          <Text className="text-base font-semibold text-ink">
            {pendingVerification ? "Verify email" : "Create account"}
          </Text>
        </Pressable>

        <Link href="/sign-in" className="mt-6 text-center text-sm text-mist">
          Already have an account? Sign in
        </Link>
      </View>
    </SafeAreaView>
  );
}
