import { ImageSourcePropType } from "react-native";

export type PostItem = {
  id: number;
  author: string;
  song: string;
  likeCount: string;
  commentCount: string;
  repostCount: string;
  messageCount: string;
  date: string;
  postImageSource: ImageSourcePropType;
  profilePictureImageSource: ImageSourcePropType;
};
