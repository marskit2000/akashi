import { useMemo, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  addMonths,
  buildMonthGrid,
  formatLongDate,
  formatMonth,
  formatTime,
  toDateKey,
} from "@/lib/date";
import { useGuidanceStore } from "@/store/useGuidanceStore";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

export default function CalendarScreen() {
  const records = useGuidanceStore((state) => state.records);
  const today = new Date();
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [selectedKey, setSelectedKey] = useState(() => toDateKey(today));

  const recordsByDay = useMemo(() => {
    const grouped = new Map<string, typeof records>();
    for (const record of records) {
      const key = toDateKey(new Date(record.createdAt));
      grouped.set(key, [...(grouped.get(key) ?? []), record]);
    }
    return grouped;
  }, [records]);

  const grid = useMemo(() => buildMonthGrid(month), [month]);
  const selectedRecords = recordsByDay.get(selectedKey) ?? [];

  return (
    <SafeAreaView className="flex-1 bg-ink">
      <ScrollView contentContainerClassName="px-6 pb-10">
        <Text className="mb-6 mt-2 text-3xl text-parchment">Daily record</Text>

        <View className="card-akashi">
          <View className="mb-4 flex-row items-center justify-between">
            <Pressable className="px-3 py-1" onPress={() => setMonth(addMonths(month, -1))}>
              <Text className="text-lg text-gold">‹</Text>
            </Pressable>
            <Text className="text-base text-parchment">{formatMonth(month)}</Text>
            <Pressable className="px-3 py-1" onPress={() => setMonth(addMonths(month, 1))}>
              <Text className="text-lg text-gold">›</Text>
            </Pressable>
          </View>

          <View className="flex-row">
            {WEEKDAYS.map((weekday, index) => (
              <Text key={`${weekday}-${index}`} className="flex-1 text-center text-xs text-mist">
                {weekday}
              </Text>
            ))}
          </View>

          <View className="mt-2 flex-row flex-wrap">
            {grid.map((day, index) => {
              if (day === null) {
                return <View key={`empty-${index}`} className="h-11 w-[14.28%]" />;
              }
              const key = toDateKey(day);
              const isSelected = key === selectedKey;
              const count = recordsByDay.get(key)?.length ?? 0;
              return (
                <Pressable
                  key={key}
                  className="h-11 w-[14.28%] items-center justify-center"
                  onPress={() => setSelectedKey(key)}
                >
                  <View
                    className={
                      isSelected
                        ? "h-9 w-9 items-center justify-center rounded-full bg-gold"
                        : "h-9 w-9 items-center justify-center rounded-full"
                    }
                  >
                    <Text className={isSelected ? "text-sm text-ink" : "text-sm text-parchment"}>
                      {day.getDate()}
                    </Text>
                  </View>
                  <View
                    className={
                      count > 0 ? "mt-0.5 h-1 w-1 rounded-full bg-gold" : "mt-0.5 h-1 w-1"
                    }
                  />
                </Pressable>
              );
            })}
          </View>
        </View>

        <Text className="mb-3 mt-8 text-base text-parchment">{formatLongDate(selectedKey)}</Text>

        {selectedRecords.length === 0 ? (
          <Text className="text-sm text-mist">No guidance on this day yet.</Text>
        ) : (
          selectedRecords.map((record) => (
            <View key={record.id} className="card-akashi mb-3">
              <Text className="text-xs text-mist">{formatTime(record.createdAt)}</Text>
              <Text className="mt-2 text-base leading-6 text-parchment">{record.sentence}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
