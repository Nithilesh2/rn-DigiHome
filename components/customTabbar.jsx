import { useRouter, useSegments } from "expo-router"
import { useEffect } from "react"
import { Dimensions, Pressable, StyleSheet, Text, View } from "react-native"
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import Chat from "@/assets/icons/Chat"
import Dashboard from "@/assets/icons/Dashboard"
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
    { name: "dashboard", label: "Home", icon: Dashboard },
    { name: "chat", label: "Chat", icon: Chat },
    { name: "expenses", label: "Expenses", icon: Expense },
    { name: "maps", label: "Maps", icon: Maps },
    { name: "settings", label: "Settings", icon: Settings },
  ]

  const ACTIVE_BG = "#2E7D32"

  const tabBarWidth = width - 30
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
            width: tabWidth - 2,
            backgroundColor: ACTIVE_BG,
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

  const ACTIVE_COLOR = "#ffffff"
  // const INACTIVE_COLOR = "#94A3B8"
  const INACTIVE_COLOR = "#3e4247"
  // const INACTIVE_COLOR = "#ffffff"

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
          color={focused ? ACTIVE_COLOR : INACTIVE_COLOR}
          fill={focused ? "#ffffff00" : "none"}
          stroke={1.35}
        />

        <Text
          style={[
            styles.label,
            { color: focused ? ACTIVE_COLOR : INACTIVE_COLOR },
          ]}
        >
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
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    // elevation: 10,
    shadowColor: "#000",
    shadowOpacity: 0.15,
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
