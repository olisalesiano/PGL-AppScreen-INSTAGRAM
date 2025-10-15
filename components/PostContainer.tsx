<<<<<<< Updated upstream
import { ImageSourcePropType } from "react-native";
import React from "react";
import { View, StyleSheet } from "react-native";
import { HEADERPOST_ITEMS } from "../data/headerpost-items";
<<<<<<< Updated upstream
import PostHeaderContainer from "./PostHeaderContainer";
=======
import { IMAGEPOST_ITEMS } from "../data/imagepost-items";
import { FOOTERPOST_ITEMS } from "../data/footerpost-items";
import PostHeaderContainer from "./PostHeaderContainer";
=======
import React from "react";
import { View, StyleSheet, ImageSourcePropType } from "react-native";
import PostHeaderContainer from "./PostHeaderContainer";
import { HEADERPOST_ITEMS } from "../data/headerpost-items";
>>>>>>> Stashed changes
import PostImageContainer from "./PostImageContainer";
import PostFooterContainer from "./PostFooterContainer";
>>>>>>> Stashed changes

type TypePostContainer = {
  id: number;
  author: string;
  song: string;
  profilePictureImageSource: ImageSourcePropType;
  postImageSource: ImageSourcePropType;
};
const PostContainer = () => {
  return (
<<<<<<< Updated upstream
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
=======
    <>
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
      <View>
        {IMAGEPOST_ITEMS.map((item, index) => (
          <PostImageContainer
            key={index}
            postImageSource={item.postImageSource}
          />
        ))}
      </View>
      <View>
        {FOOTERPOST_ITEMS.map((item, index) => (
          <PostFooterContainer
            key={index}
            likeIconSource={item.likeIconSource}
            likeCount={item.likeCount}
            commentIconSource={item.commentIconSource}
            commentCount={item.commentCount}
            repostIconSource={item.repostIconSource}
            repostCount={item.repostCount}
            messageIconSource={item.messageIconSource}
            messageCount={item.messageCount}
            saveIconSource={item.saveIconSource}
            date={item.date}
          />
        ))}
      </View>
    </>
>>>>>>> Stashed changes
  );
};

const styles = StyleSheet.create({});

export default PostContainer;
