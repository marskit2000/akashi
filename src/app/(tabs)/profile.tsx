import { useAuth, useUser } from "@clerk/clerk-expo";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { daysBetween, formatLongDate, toDateKey } from "@/lib/date";
import { useGuidanceStore } from "@/store/useGuidanceStore";

type StatProps = {
  label: string;
  value: string;
};

function Stat({ label, value }: StatProps) {
  return (
    <View className="card-akashi flex-1">
      <Text className="text-2xl text-gold">{value}</Text>
      <Text className="mt-1 text-xs text-mist">{label}</Text>
    </View>
  );
}

export default function ProfileScreen() {
  const { user } = useUser();
  const { signOut } = useAuth();
  const records = useGuidanceStore((state) => state.records);
  const joinedAt = useGuidanceStore((state) => state.joinedAt);

  const joinedIso = user?.createdAt?.toISOString() ?? joinedAt;
  const daysJoined = joinedIso === null || joinedIso === undefined ? 0 : daysBetween(joinedIso, new Date()) + 1;
  const activeDays = new Set(records.map((record) => toDateKey(new Date(record.createdAt)))).size;

  return (
    <SafeAreaView className="flex-1 bg-ink">
      <ScrollView contentContainerClassName="px-6 pb-10">
        <Text className="mb-6 mt-2 text-3xl text-parchment">Profile</Text>

        <View className="card-akashi mb-6 items-center py-8">
          <View className="h-20 w-20 items-center justify-center rounded-full bg-gold">
            <Text className="text-3xl text-ink">
              {(user?.firstName ?? user?.emailAddresses[0]?.emailAddress ?? "A")
                .charAt(0)
                .toUpperCase()}
            </Text>
          </View>
          <Text className="mt-4 text-lg text-parchment">{user?.fullName ?? "Seeker"}</Text>
          <Text className="mt-1 text-sm text-mist">
            {user?.emailAddresses[0]?.emailAddress ?? ""}
          </Text>
          {joinedIso !== null && joinedIso !== undefined ? (
            <Text className="mt-3 text-xs text-mist">
              Joined {formatLongDate(toDateKey(new Date(joinedIso)))}
            </Text>
          ) : null}
        </View>

        <View className="mb-3 flex-row gap-3">
          <Stat label="Days joined" value={`${daysJoined}`} />
          <Stat label="Guidances" value={`${records.length}`} />
          <Stat label="Active days" value={`${activeDays}`} />
        </View>

        <Pressable
          className="mt-8 items-center rounded-full border border-gold py-3 active:opacity-80"
          onPress={() => {
            void signOut();
          }}
        >
          <Text className="text-base text-gold">Sign out</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
