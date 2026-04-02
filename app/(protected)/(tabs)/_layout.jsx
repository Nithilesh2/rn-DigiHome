import { Tabs } from "expo-router";
import { Text, View } from "react-native";
import CustomTabBar from "../../../components/customTabbar"
import Dashboard from "../../../assets/icons/Dashboard.jsx";
import Chat from "./../../../assets/icons/Chat";
import Expense from "./../../../assets/icons/Expense";
import Maps from "./../../../assets/icons/Maps";
import Settings from "./../../../assets/icons/Settings";

export default function TabLayout() {
  const ACTIVE_TAB = "#3B82F6"
  const WHITE = "#FFFFFF"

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
        <Tabs.Screen
          name="dashboard"
          options={{
            tabBarLabel: ({ focused }) => (
              <Text
                style={{ color: focused ? ACTIVE_TAB : "#000", fontSize: 12 }}
              >
                Home
              </Text>
            ),
            tabBarIcon: ({ focused }) => (
              <Dashboard
                fill={focused ? ACTIVE_TAB : "transparent"}
                color={focused ? WHITE : "#000000"}
                // stroke={1.5}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="chat"
          options={{
            tabBarLabel: ({ focused }) => (
              <Text
                style={{ color: focused ? "#3B82F6" : "#000", fontSize: 12 }}
              >
                Chat
              </Text>
            ),
            tabBarIcon: ({ focused }) => (
              <Chat
                fill={focused ? "#3B82F6" : "transparent"}
                color={focused ? "#FFFFFF" : "#000000"}
                // stroke={1.5}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="expenses"
          options={{
            tabBarLabel: ({ focused }) => (
              <Text
                style={{ color: focused ? "#3B82F6" : "#000", fontSize: 12 }}
              >
                Expenses
              </Text>
            ),
            tabBarIcon: ({ focused }) => (
              <Expense
                fill={focused ? "#3B82F6" : "transparent"}
                color={focused ? "#FFFFFF" : "#000000"}
                // stroke={1.5}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="maps"
          options={{
            tabBarLabel: ({ focused }) => (
              <Text
                style={{ color: focused ? "#3B82F6" : "#000", fontSize: 12 }}
              >
                Maps
              </Text>
            ),
            tabBarIcon: ({ focused }) => (
              <Maps
                fill={focused ? "#3B82F6" : "transparent"}
                color={focused ? "#FFFFFF" : "#000000"}
                // stroke={1.5}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            tabBarLabel: ({ focused }) => (
              <Text
                style={{ color: focused ? "#3B82F6" : "#000", fontSize: 12 }}
              >
                Settings
              </Text>
            ),
            tabBarIcon: ({ focused }) => (
              <Settings
                fill={focused ? "#3B82F6" : "transparent"}
                color={focused ? "#FFFFFF" : "#000000"}
                // stroke={1.5}
              />
            ),
          }}
        />
      </Tabs>

      <CustomTabBar />
    </View>
  )
}
