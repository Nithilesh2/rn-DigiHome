import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Settings = () => {
  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View>
        <Text style={styles.text}>Settings</Text>
      </View>
    </SafeAreaView>
  )
}

export default Settings

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#0F1A10",
  },
  text: {
    color: "white",
  },
})
