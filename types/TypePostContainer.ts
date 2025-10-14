import { ImageSourcePropType } from "react-native";

export type TypePostContainer = {
  id: number;
  author: string;
  song: string;
  profilePictureImageSource: ImageSourcePropType;
  postImageSource: ImageSourcePropType;
};
