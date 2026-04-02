import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Expenses = () => {
  return (
    <SafeAreaView style={styles.safe} edges={["top"]}>
      <View>
        <Text style={styles.text}>Expenses</Text>
      </View>
    </SafeAreaView>
  )
}

export default Expenses

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#0F1A10",
  },
  text: {
    color: "white",
  },
})
