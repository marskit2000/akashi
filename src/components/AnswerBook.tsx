import { useCallback, useMemo, useState } from "react";
import { Animated, PanResponder, Pressable, Text, View } from "react-native";

import { pickRandomAnswer } from "@/data/answers";
import type { Answer } from "@/types/guidance";

type AnswerBookProps = {
  onReveal: (answer: Answer) => void;
};

const SWIPE_DISTANCE = 60;

export function AnswerBook({ onReveal }: AnswerBookProps) {
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [cover] = useState(() => new Animated.Value(0));

  const open = useCallback(() => {
    if (answer !== null) {
      return;
    }
    const revealed = pickRandomAnswer();
    setAnswer(revealed);
    onReveal(revealed);
    Animated.spring(cover, { toValue: 1, useNativeDriver: true, friction: 7 }).start();
  }, [answer, cover, onReveal]);

  const close = () => {
    Animated.timing(cover, { toValue: 0, duration: 220, useNativeDriver: true }).start(() => {
      setAnswer(null);
    });
  };

  const pan = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_event, gesture) => Math.abs(gesture.dy) > 8,
        onPanResponderRelease: (_event, gesture) => {
          if (gesture.dy < -SWIPE_DISTANCE) {
            open();
          }
        },
      }),
    [open],
  );

  const coverStyle = {
    pointerEvents: answer === null ? ("auto" as const) : ("none" as const),
    opacity: cover.interpolate({ inputRange: [0, 1], outputRange: [1, 0] }),
    transform: [
      { translateY: cover.interpolate({ inputRange: [0, 1], outputRange: [0, -220] }) },
      { rotate: cover.interpolate({ inputRange: [0, 1], outputRange: ["0deg", "-12deg"] }) },
    ],
  };

  return (
    <View className="items-center">
      <View
        className="h-[380px] w-full max-w-[320px] select-none justify-center"
        {...pan.panHandlers}
      >
        <View className="h-full w-full items-center justify-center rounded-3xl bg-parchment px-8 py-10">
          {answer === null ? (
            <Text selectable={false} className="text-center text-base text-ink-soft">
              Swipe the book upwards to open it.
            </Text>
          ) : (
            <>
              <Text className="text-center text-2xl leading-9 text-ink">{answer.sentence}</Text>
              <Text className="mt-6 text-xs uppercase tracking-widest text-mist">Akashi</Text>
            </>
          )}
        </View>

        <Animated.View
          className="absolute inset-0 items-center justify-center rounded-3xl border border-gold bg-ink-soft"
          style={coverStyle}
        >
          <Text selectable={false} className="text-4xl tracking-[8px] text-gold">
            AKASHI
          </Text>
          <Text selectable={false} className="mt-3 text-sm text-mist">
            The book of answers
          </Text>
          <Text selectable={false} className="mt-10 text-xs text-mist">
            swipe up
          </Text>
        </Animated.View>
      </View>

      <Pressable
        className="mt-10 rounded-full bg-gold px-8 py-3 active:opacity-80"
        onPress={answer === null ? open : close}
      >
        <Text className="text-base font-semibold text-ink">
          {answer === null ? "Open the book" : "Ask again"}
        </Text>
      </Pressable>
    </View>
  );
}
