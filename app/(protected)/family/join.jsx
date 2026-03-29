import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router';

const Join = () => {

  const router = useRouter()

  return (
    <View>
      <Text>Join</Text>
      <TouchableOpacity onPress={() => router.push("/dashboard")}>
        <Text>Go to Dashboard</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Join

const styles = StyleSheet.create({})