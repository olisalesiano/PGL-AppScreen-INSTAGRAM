import { ImageSourcePropType } from "react-native";
import React from "react";
import { View, StyleSheet } from "react-native";

type TypePostContainer = {
  id: number;
  author: string;
  song: string;
  profilePictureImageSource: ImageSourcePropType;
  postImageSource: ImageSourcePropType;
};

const PostContainer: React.FC<TypePostContainer> = ({
  id,
  author,
  song,
  profilePictureImageSource,
  postImageSource,
}) => {
  return <View></View>;
};

const styles = StyleSheet.create({});

export default PostContainer;
