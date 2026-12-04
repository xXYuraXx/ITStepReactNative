import { Tabs } from "expo-router";
import { Text } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#4A90E2",
        tabBarInactiveTintColor: "#888",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Завдання",
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 18 }}>✓</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          title: "Статистика",
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 18 }}>★</Text>
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: "Про додаток",
          tabBarIcon: ({ color }) => (
            <Text style={{ color, fontSize: 18 }}>ℹ</Text>
          ),
        }}
      />
    </Tabs>
  );
}
