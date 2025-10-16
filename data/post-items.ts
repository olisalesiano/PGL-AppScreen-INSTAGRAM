import { PostItem } from "../types/post-item";

export const POST_ITEMS: PostItem[] = [
  {
    //post1
    id: 1,
    postImageSource: require("../assets/db-images/post1.jpg"),
    profilePictureImageSource: require("../assets/db-images/wawi-pfp.jpg"),
    author: "wawawiwacomics",
    song: "Mohit Saini · Path to Peace",
    likeCount: "62,K",
    commentCount: "112",
    repostCount: "9,3K",
    messageCount: "3,1K",
    date: "24 September, 2025",
  },
  {
    //post2
    id: 2,
    postImageSource: require("../assets/db-images/rey-hermigua.webp"),
    profilePictureImageSource: require("../assets/db-images/gomera-pfp.jpg"),
    author: "La Gomera",
    song: "Dice Que Te Vas · Los Cuates",
    likeCount: "102",
    commentCount: "24,5K",
    repostCount: "12,2K",
    messageCount: "43,8K",
    date: "12 January, 2023",
  },
];
