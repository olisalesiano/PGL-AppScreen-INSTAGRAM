<<<<<<< Updated upstream
<<<<<<< Updated upstream
import { ImageSourcePropType } from "react-native";
import React from "react";
import { View, StyleSheet } from "react-native";
import { HEADERPOST_ITEMS } from "../data/headerpost-items";
import PostHeaderContainer from "./PostHeaderContainer";
=======
import React from "react";
import { View, StyleSheet, ImageSourcePropType } from "react-native";
import PostHeaderContainer from "./PostHeaderContainer";
import { HEADERPOST_ITEMS } from "../data/headerpost-items";
>>>>>>> Stashed changes
=======
import { ImageSourcePropType, View, StyleSheet } from "react-native";
import React from "react";
>>>>>>> Stashed changes

import PostHeaderContainer from "./PostHeaderContainer";
import PostImageContainer from "./PostImageContainer";
import PostFooterContainer from "./PostFooterContainer";
import { POST_ITEMS } from "../data/post-items";

type PostItem = {
  id: number;
  author: string;
  song: string;
  profilePictureImageSource: ImageSourcePropType;
  postImageSource: ImageSourcePropType;
  likeCount: number;
  commentCount: number;
  repostCount: number;
  messageCount: number;
  date: string;
};
const PostContainer = () => {
  return (
    <>
      <View>
        {POST_ITEMS.map((item, index) => (
          <View key={item.id}>
            <PostHeaderContainer
              author={item.author}
              song={item.song}
              profilePictureImageSource={item.profilePictureImageSource}
            />
            <PostImageContainer postImageSource={item.postImageSource} />
            <PostFooterContainer
              // TODO: ICONOS PONERLOS A PELO
              likeCount={item.likeCount}
              commentCount={item.commentCount}
              repostCount={item.repostCount}
              messageCount={item.messageCount}
              date={item.date}
            />
          </View>
        ))}
      </View>
    </>
  );
};

const styles = StyleSheet.create({});

export default PostContainer;
