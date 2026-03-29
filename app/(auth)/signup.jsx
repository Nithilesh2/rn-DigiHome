import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Signup = () => {
  const router = useRouter()

  return (
    <View>
      <TouchableOpacity onPress={() => router.push("/login")}>
        <Text>go to Login</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Signup

const styles = StyleSheet.create({})
