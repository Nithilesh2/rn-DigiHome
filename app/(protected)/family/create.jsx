import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const Create = () => {
  const router = useRouter()

  return (
    <View>
      <TouchableOpacity onPress={() => router.push("/family/join")}>
        <Text>Join family</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Create

const styles = StyleSheet.create({})
