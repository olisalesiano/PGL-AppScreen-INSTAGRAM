import React from "react";
import { View, Image, StyleSheet, Text } from "react-native";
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
  return (
    <View style={styles.fullContainer}>
      <View style={styles.container}>
        <View style={styles.leftIcons}>
          <View style={styles.iconWithText}>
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
      </View>
      <Text style={styles.date}>{date}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  fullContainer: {
    backgroundColor: "#0b0e12",
    marginBottom: 10,
  },
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0b0e12",
    padding: 8,
    paddingHorizontal: 15,
  },
  leftIcons: {
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  iconWithText: {
    flexDirection: "row",
    alignItems: "center",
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
  },
});

export default PostFooterContainer;
