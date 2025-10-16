import React from "react";
import { View, StyleSheet, Text, Image, ScrollView } from "react-native";
import PostContainer from "./components/PostContainer";

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.appHeader}>
        <Image
          style={styles.appHeaderImage}
          source={require("./assets/interactive-icons/arrow-left.png")}
        />
        <Text style={styles.appHeaderText}>Posts</Text>
      </View>
      <ScrollView style={styles.body}>
        <PostContainer />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },
  appHeader: {
    flexDirection: "row",
    paddingTop: 45,
    backgroundColor: "#0b0e12",
    alignItems: "center",
    paddingLeft: 30,
    paddingBottom: 10,
    height: 100,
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
    flex: 1,
    backgroundColor: "#272727ff",
  },
});
