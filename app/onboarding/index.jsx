import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import React from "react"
import { useRouter } from "expo-router"

const Index = () => {
  const router = useRouter()

  return (
    <View>
      <Text>onboarding</Text>
      <TouchableOpacity onPress={() => router.push("/login")}>
        <Text>go to Login</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Index

const styles = StyleSheet.create({})
