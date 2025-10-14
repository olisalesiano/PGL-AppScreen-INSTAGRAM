import React from "react";
import { TypeImagePostContainer } from "../types/TypeImagePostContainer";
import { View, Image, StyleSheet } from "react-native";

const PostImageContainer: React.FC<TypeImagePostContainer> = ({
  postImageSource,
}) => {
  return (
    <View style={styles.imageContainer}>
      <Image source={postImageSource} style={styles.postImage} />
    </View>
  );
};

const styles = StyleSheet.create({
  imageContainer: {
    width: "100%",
    maxHeight: 400,
  },
  postImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover", // mantiene proporción y recorta
  },
});

export default PostImageContainer;
