import React, { useEffect } from "react"
import { View, Text, Pressable, StyleSheet, Dimensions } from "react-native"
import { useRouter, useSegments } from "expo-router"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
} from "react-native-reanimated"

import Dashboard from "@/assets/icons/Dashboard"
import Chat from "@/assets/icons/Chat"
import Expense from "@/assets/icons/Expense"
import Maps from "@/assets/icons/Maps"
import Settings from "@/assets/icons/Settings"

const { width } = Dimensions.get("window")

export default function CustomTabBar() {
  const router = useRouter()
  const segments = useSegments()
  const insets = useSafeAreaInsets()

  const currentRoute = segments[segments.length - 1]

  const tabs = [
    { name: "dashboard", label: "Home", icon: Dashboard, color: "#14B8A6" },
    { name: "chat", label: "Chat", icon: Chat, color: "#3B82F6" },
    { name: "expenses", label: "Expenses", icon: Expense, color: "#EF4444" },
    { name: "maps", label: "Maps", icon: Maps, color: "#10B981" },
    { name: "settings", label: "Settings", icon: Settings, color: "#6B7280" },
  ]

  const tabBarWidth = width - 40
  const tabWidth = tabBarWidth / 5

  const translateX = useSharedValue(0)

  useEffect(() => {
    const index = tabs.findIndex((t) => t.name === currentRoute)
    translateX.value = withSpring(index * tabWidth, {
      damping: 20,
      stiffness: 160,
      mass: 0.8,
    })
  }, [currentRoute])

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value + 5 }],
  }))

  const activeTab = tabs.find((t) => t.name === currentRoute)
  const activeColor = activeTab?.color || "#007AFF"

  return (
    <View
      style={[
        styles.container,
        {
          width: tabBarWidth,
          bottom: insets.bottom > 0 ? insets.bottom : 20,
        },
      ]}
    >
      <Animated.View
        style={[
          styles.indicator,
          {
            width: tabWidth - 5,
            backgroundColor: activeColor,
          },
          indicatorStyle,
        ]}
      />

      {tabs.map((tab) => {
        const focused = currentRoute === tab.name
        const Icon = tab.icon

        return (
          <TabItem
            key={tab.name}
            tab={tab}
            focused={focused}
            Icon={Icon}
            color={tab.color}
            onPress={() => router.push(`/${tab.name}`)}
          />
        )
      })}
    </View>
  )
}

function TabItem({ tab, focused, Icon, onPress, color }) {
  const scale = useSharedValue(1)

  useEffect(() => {
    scale.value = withSpring(focused ? 1.1 : 1)
  }, [focused])

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }))

  return (
    <Pressable
      style={styles.tab}
      onPressIn={() => {
        scale.value = withTiming(0.9)
      }}
      onPressOut={() => {
        scale.value = withSpring(focused ? 1.1 : 1)
      }}
      onPress={onPress}
    >
      <Animated.View style={[animatedStyle, styles.tabContent]}>
        <Icon
          width={22}
          height={22}
          color={focused ? "#fff" : color}
          fill={focused ? "#fff" : "none"}
        />

        <Text style={[styles.label, { color: focused ? "#fff" : color }]}>
          {tab.label}
        </Text>
      </Animated.View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    alignSelf: "center",
    height: 65,
    flexDirection: "row",
    borderRadius: 40,
    backgroundColor: "#fff",
    elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    overflow: "hidden",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontSize: 11,
    marginTop: 2,
    fontWeight: "600",
  },
  indicator: {
    position: "absolute",
    height: "85%",
    backgroundColor: "#007AFF",
    borderRadius: 30,
    top: "7.5%",
  },
  tabContent: {
    alignItems: "center",
    justifyContent: "center",
  },
})
