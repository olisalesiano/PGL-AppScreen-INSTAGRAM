import React from "react";
<<<<<<< Updated upstream
import { View, Text, Image, StyleSheet } from "react-native";
import { TypeHeaderPostContainer } from "../types/TypeHeaderPostContainer";

const PostHeaderContainer: React.FC<TypeHeaderPostContainer> = ({
  author,
  song,
  profilePictureImageSource,
}) => {
=======
import {
  View,
  Text,
  Image,
  StyleSheet,
  ImageSourcePropType,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";

type PostHeaderProps = {
  author: string;
  song: string;
  profilePictureImageSource: ImageSourcePropType;
};

const PostHeaderContainer: React.FC<PostHeaderProps> = (
  props: PostHeaderProps
) => {
  const { author, song, profilePictureImageSource } = props;
>>>>>>> Stashed changes
  return (
    <View style={styles.container}>
      <Image source={profilePictureImageSource} style={styles.profileImage} />
      <View>
        <Text style={styles.author}>{author}</Text>
<<<<<<< Updated upstream
        <Text style={styles.song}>{song}</Text>
=======
        <View style={styles.songContainer}>
          <FontAwesome
            style={styles.songIcon}
            name="music"
            size={12}
            color="white"
          />
          <Text style={styles.song}>{song}</Text>
        </View>
>>>>>>> Stashed changes
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
<<<<<<< Updated upstream
    marginTop: 1,
=======
    marginTop: 0.5,
>>>>>>> Stashed changes
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0b0e12",
    padding: 10,
<<<<<<< Updated upstream
    marginBottom: 10,
  },
  profileImage: {
    width: 45,
    height: 45,
=======
  },
  profileImage: {
    width: 40,
    height: 40,
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
=======
    marginLeft: 8,
  },
  songContainer: {
    flexDirection: "row",
  },
  songIcon: {
    marginTop: 4,
>>>>>>> Stashed changes
  },
});

export default PostHeaderContainer;
