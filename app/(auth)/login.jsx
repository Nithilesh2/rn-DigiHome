import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
import React from "react"
import { useRouter } from "expo-router"

const Login = () => {
  const router = useRouter()

  return (
    <View>
      <Text>login</Text>

      <TouchableOpacity onPress={() => router.push("/signup")}>
        <Text>signup</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/family/create")}>
        <Text>create family</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/family/join")}>
        <Text>join family</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Login

const styles = StyleSheet.create({})
