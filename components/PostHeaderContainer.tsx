import React from "react";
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
  return (
    <View style={styles.container}>
      <Image source={profilePictureImageSource} style={styles.profileImage} />
      <View>
        <Text style={styles.author}>{author}</Text>
        <View style={styles.songContainer}>
          <FontAwesome
            style={styles.songIcon}
            name="music"
            size={12}
            color="white"
          />
          <Text style={styles.song}>{song}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 0.5,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0b0e12",
    padding: 10,
  },
  profileImage: {
    width: 40,
    height: 40,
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
    marginLeft: 8,
  },
  songContainer: {
    flexDirection: "row",
  },
  songIcon: {
    marginTop: 4,
  },
});

export default PostHeaderContainer;
