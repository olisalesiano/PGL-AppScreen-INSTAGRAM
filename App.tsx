import React from "react";
import { View, StyleSheet, Text, Image } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.appHeader}>
        <Image
          style={styles.appHeaderImage}
          source={require("./assets/interactive-icons/arrow-left.png")}
        ></Image>
        <Text style={styles.appHeaderText}>Posts</Text>
      </View>
      <View style={styles.body}>
        <Text>Body</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 5,
    backgroundColor: "transparent",
  },
  appHeader: {
    flexDirection: "row",
    paddingTop: 35,
    flex: 1,
    backgroundColor: "#0c0f14",
    alignItems: "center",
    paddingLeft: 30,
    color: "#f8faf9",
  },
  appHeaderText: {
    paddingLeft: 30,
    color: "#f8faf9",
    fontSize: 35,
    fontWeight: "bold",
  },
  appHeaderImage: {
    height: 42,
    width: 42,
    tintColor: "white",
  },
  body: {
    flex: 10,
    backgroundColor: "#f8faf9",
  },
});
