import React from "react";
import { View, StyleSheet, ImageSourcePropType } from "react-native";
import PostHeaderContainer from "./PostHeaderContainer";
import { HEADERPOST_ITEMS } from "../data/headerpost-items";

import PostImageContainer from "./PostImageContainer";
import PostFooterContainer from "./PostFooterContainer";

type TypePostContainer = {
  id: number;
  author: string;
  song: string;
  profilePictureImageSource: ImageSourcePropType;
  postImageSource: ImageSourcePropType;
};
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
};

const styles = StyleSheet.create({});

export default PostContainer;
