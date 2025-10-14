import React from "react";
import { View, StyleSheet } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <View></View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },
  header: {
    flex: 1,
    backgroundColor: "#1d4e85cc",
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    flex: 14,
    backgroundColor: "#d3d3d3cc",
  },
  footer: {
    flex: 1,
    backgroundColor: "#7a2ab2cc",
    alignItems: "center",
    justifyContent: "center",
  },
});
