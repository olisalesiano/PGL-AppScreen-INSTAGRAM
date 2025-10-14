<<<<<<< Updated upstream
import { ImageSourcePropType } from "react-native";
import React from "react";
import { View, StyleSheet } from "react-native";
=======
import React from "react";
import { View, StyleSheet, ImageSourcePropType } from "react-native";
import PostHeaderContainer from "./PostHeaderContainer";
import { HEADERPOST_ITEMS } from "../data/headerpost-items";
>>>>>>> Stashed changes

type TypePostContainer = {
  id: number;
  author: string;
  song: string;
  profilePictureImageSource: ImageSourcePropType;
  postImageSource: ImageSourcePropType;
};

<<<<<<< Updated upstream
const PostContainer: React.FC<TypePostContainer> = ({
  id,
  author,
  song,
  profilePictureImageSource,
  postImageSource,
}) => {
  return <View></View>;
=======
const PostContainer = () => {
  return (
    <View>
      {HEADERPOST_ITEMS.map((item, index) => (
        <PostHeaderContainer
          key={index}
          author={item.author}
          song={item.song}
          profilePictureImageSource={item.profilePictureImageSource}
        />
      ))}
    </View>
  );
>>>>>>> Stashed changes
};

const styles = StyleSheet.create({});

export default PostContainer;
