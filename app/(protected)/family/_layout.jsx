import { Stack } from "expo-router"

const _layout = () => {
  return (
    <Stack>
      <Stack.Screen name="create" options={{ headerShown: false }} />
      <Stack.Screen name="join" options={{ headerShown: false }} />
    </Stack>
  )
}

export default _layout
