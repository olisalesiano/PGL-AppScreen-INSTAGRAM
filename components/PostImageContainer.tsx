import React from "react";
// import { TypeImagePostContainer } from "../types/TypeImagePostContainer";
import { View, Image, StyleSheet, ImageSourcePropType } from "react-native";

type ImagePostProps = {
  postImageSource: ImageSourcePropType;
};

const PostImageContainer: React.FC<ImagePostProps> = (
  props: ImagePostProps
) => {
  const { postImageSource } = props;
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
    resizeMode: "cover",
  },
});

export default PostImageContainer;
