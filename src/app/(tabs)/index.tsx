import { SafeAreaView } from "react-native-safe-area-context";
import { Text, View } from "react-native";

import { AnswerBook } from "@/components/AnswerBook";
import { useGuidanceStore } from "@/store/useGuidanceStore";

export default function BookScreen() {
  const addRecord = useGuidanceStore((state) => state.addRecord);

  return (
    <SafeAreaView className="flex-1 bg-ink">
      <View className="flex-1 justify-center px-6">
        <Text className="mb-2 text-center text-3xl text-parchment">Ask Akashi</Text>
        <Text className="mb-10 text-center text-sm text-mist">
          Hold your question in mind, then open the book.
        </Text>
        <AnswerBook onReveal={addRecord} />
      </View>
    </SafeAreaView>
  );
}
