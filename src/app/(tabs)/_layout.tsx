import { Tabs } from "expo-router";
import { Text } from "react-native";

type TabIconProps = {
  glyph: string;
  focused: boolean;
};

function TabIcon({ glyph, focused }: TabIconProps) {
  return <Text className={focused ? "text-xl" : "text-xl opacity-40"}>{glyph}</Text>;
}

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#d8b25f",
        tabBarInactiveTintColor: "#a7a3c4",
        tabBarStyle: { backgroundColor: "#1a1830", borderTopColor: "#1a1830" },
        sceneStyle: { backgroundColor: "#0b0a1a" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Book",
          tabBarIcon: ({ focused }) => <TabIcon glyph="📖" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="calendar"
        options={{
          title: "Calendar",
          tabBarIcon: ({ focused }) => <TabIcon glyph="🗓️" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ focused }) => <TabIcon glyph="✨" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
