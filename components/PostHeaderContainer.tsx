import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { TypeHeaderPostContainer } from "../types/TypeHeaderPostContainer";

const PostHeaderContainer: React.FC<TypeHeaderPostContainer> = ({
  author,
  song,
  profilePictureImageSource,
}) => {
  return (
    <View style={styles.container}>
      <Image source={profilePictureImageSource} style={styles.profileImage} />
      <View>
        <Text style={styles.author}>{author}</Text>
        <Text style={styles.song}>{song}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0b0e12",
    padding: 10,
    marginBottom: 10,
  },
  profileImage: {
    width: 45,
    height: 45,
    borderRadius: 25,
    marginRight: 10,
  },
  author: {
    fontWeight: "bold",
    color: "#fff",
    fontSize: 20,
  },
  song: {
    color: "#f2f2f2",
    fontSize: 14,
  },
});

export default PostHeaderContainer;
