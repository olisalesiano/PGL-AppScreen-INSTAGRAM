import React from "react";
import { View, Image, StyleSheet, Text } from "react-native";
<<<<<<< Updated upstream
import { TypeFooterPostContainer } from "../types/TypeFooterPostContainer";

const PostFooterContainer: React.FC<TypeFooterPostContainer> = ({
  likeIconSource,
  likeCount,
  commentIconSource,
  commentCount,
  repostIconSource,
  repostCount,
  messageIconSource,
  messageCount,
  saveIconSource,
  date,
}) => {
=======
import { PostItem } from "../types/post-item";
import { FontAwesome } from "@expo/vector-icons";

type PostFooterProps = {
  likeCount: string;
  commentCount: string;
  repostCount: string;
  messageCount: string;
  date: string;
};

const PostFooterContainer: React.FC<PostFooterProps> = (
  props: PostFooterProps
) => {
  const { likeCount, commentCount, repostCount, messageCount, date } = props;
>>>>>>> Stashed changes
  return (
    <View style={styles.fullContainer}>
      <View style={styles.container}>
        <View style={styles.leftIcons}>
          <View style={styles.iconWithText}>
<<<<<<< Updated upstream
            <Image source={likeIconSource} style={styles.likeIcon} />
            <Text style={styles.text}>{likeCount}</Text>
          </View>
          <View style={styles.iconWithText}>
            <Image source={commentIconSource} style={styles.commentIcon} />
            <Text style={styles.text}>{commentCount}</Text>
          </View>
          <View style={styles.iconWithText}>
            <Image source={repostIconSource} style={styles.repostIcon} />
            <Text style={styles.text}>{repostCount}</Text>
          </View>
          <View style={styles.iconWithText}>
            <Image source={messageIconSource} style={styles.messageIcon} />
            <Text style={styles.text}>{messageCount}</Text>
          </View>
        </View>
        <Image source={saveIconSource} style={styles.saveIcon} />
=======
            <FontAwesome name="heart" size={24} color="white" />
            <Text style={styles.text}>{likeCount}</Text>
          </View>
          <View style={styles.iconWithText}>
            <FontAwesome name="comment" size={24} color="white" />
            <Text style={styles.text}>{commentCount}</Text>
          </View>
          <View style={styles.iconWithText}>
            <FontAwesome name="retweet" size={24} color="white" />
            <Text style={styles.text}>{repostCount}</Text>
          </View>
          <View style={styles.iconWithText}>
            <FontAwesome name="paper-plane" size={24} color="white" />
            <Text style={styles.text}>{messageCount}</Text>
          </View>
        </View>
        <FontAwesome name="bookmark" size={24} color="white" />
>>>>>>> Stashed changes
      </View>
      <Text style={styles.date}>{date}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  fullContainer: {
    backgroundColor: "#0b0e12",
<<<<<<< Updated upstream
    marginBottom: 10,
  },
  container: {
=======
    marginBottom: 1,
  },
  container: {
    marginTop: 10,
    marginBottom: 8,
>>>>>>> Stashed changes
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0b0e12",
    padding: 8,
    paddingHorizontal: 15,
  },
  leftIcons: {
    flexDirection: "row",
<<<<<<< Updated upstream
    gap: 10,
=======
    gap: 12,
>>>>>>> Stashed changes
    alignItems: "center",
  },
  iconWithText: {
    flexDirection: "row",
    alignItems: "center",
<<<<<<< Updated upstream
    gap: 5,
  },
  likeIcon: {
    width: 28,
    height: 28,
    tintColor: "#fff",
  },
  commentIcon: {
    width: 30,
    height: 30,
    tintColor: "#fff",
  },
  repostIcon: {
    width: 40,
    height: 40,
    tintColor: "#fff",
  },
  messageIcon: {
    width: 29,
    height: 29,
    tintColor: "#fff",
  },
  saveIcon: {
    width: 23,
    height: 23,
    tintColor: "#fff",
  },
  text: {
    color: "#fff",
    fontSize: 14,
  },
  date: {
    color: "#808080",
    fontSize: 11,
    paddingLeft: 15,
    paddingBottom: 16,
    marginBottom: 0.5,
=======
    gap: 8,
  },
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: 600,
  },
  date: {
    color: "#808080",
    fontSize: 14,
    paddingLeft: 15,
    paddingBottom: 16,
    marginBottom: 3,
>>>>>>> Stashed changes
  },
});

export default PostFooterContainer;
