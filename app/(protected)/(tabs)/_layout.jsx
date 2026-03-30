import { Tabs } from "expo-router"
import { View } from "react-native"
import CustomTabBar from "../../../components/customTabbar"

export default function TabLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBar: () => null,
          tabBarStyle: {
            display: "none",
            height: 0,
            position: "absolute",
          },
        }}
      >
        <Tabs.Screen name="dashboard" />
        <Tabs.Screen name="chat" />
        <Tabs.Screen name="expenses" />
        <Tabs.Screen name="maps" />
        <Tabs.Screen name="settings" />
      </Tabs>

      <CustomTabBar />
    </View>
  )
}
