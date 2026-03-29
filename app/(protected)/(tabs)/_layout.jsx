import { Tabs } from "expo-router";

import { HapticTab } from "@/components/haptic-tab";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen name="dashboard" />
      <Tabs.Screen name="chat" />
      <Tabs.Screen name="expenses" />
      <Tabs.Screen name="maps" />
      <Tabs.Screen name="settings" />
    </Tabs>
  )
}
