import React from "react";
import { View, Image, StyleSheet, Text } from "react-native";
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
  return (
    <View style={styles.fullContainer}>
      <View style={styles.container}>
        <View style={styles.leftIcons}>
          <View style={styles.iconWithText}>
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
      </View>
      <Text style={styles.date}>{date}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  fullContainer: {
    backgroundColor: "#0b0e12",
    marginBottom: 1,
  },
  container: {
    marginTop: 10,
    marginBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0b0e12",
    padding: 8,
    paddingHorizontal: 15,
  },
  leftIcons: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  iconWithText: {
    flexDirection: "row",
    alignItems: "center",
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
  },
});

export default PostFooterContainer;
