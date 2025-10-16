import React from "react";
<<<<<<< Updated upstream
import { TypeImagePostContainer } from "../types/TypeImagePostContainer";
import { View, Image, StyleSheet } from "react-native";

const PostImageContainer: React.FC<TypeImagePostContainer> = ({
  postImageSource,
}) => {
=======
// import { TypeImagePostContainer } from "../types/TypeImagePostContainer";
import { View, Image, StyleSheet, ImageSourcePropType } from "react-native";

type ImagePostProps = {
  postImageSource: ImageSourcePropType;
};

const PostImageContainer: React.FC<ImagePostProps> = (
  props: ImagePostProps
) => {
  const { postImageSource } = props;
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
    resizeMode: "cover", // mantiene proporción y recorta
=======
    resizeMode: "cover",
>>>>>>> Stashed changes
  },
});

export default PostImageContainer;
