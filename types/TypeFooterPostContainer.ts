import { ImageSourcePropType } from "react-native";

export type TypeFooterPostContainer = {
  likeIconSource: ImageSourcePropType;
  likeCount: string;
  commentIconSource: ImageSourcePropType;
  commentCount: string;
  repostIconSource: ImageSourcePropType;
  repostCount: string;
  messageIconSource: ImageSourcePropType;
  messageCount: string;
  saveIconSource: ImageSourcePropType;
  date: string;
};
