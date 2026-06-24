export interface Post {
  id: string;
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  time: string;
  content: string;
  image?: string;
  commentsCount: number;
  retweetsCount: number;
  likesCount: number;
  viewsCount: string;
  likedByMe: boolean;
  retweetedByMe: boolean;
  isPinned?: boolean;
  repliedTo?: string; // Handle layout threading
  isFrenchySelf?: boolean;
}

export interface Notification {
  id: string;
  type: 'like' | 'follow' | 'reply' | 'like_reply';
  senderName: string;
  senderHandle?: string;
  senderAvatar: string | string[]; // Array of avatars for aggregated likes
  text: string;
  previewContent?: string;
  time: string;
  commentDetails?: {
    commentsCount: number;
    retweetsCount: number;
    likesCount: number;
    likedByMe?: boolean;
    retweetedByMe?: boolean;
  };
}

export interface Trend {
  id: string;
  category: string;
  topic: string;
  postsCount: string;
}

export interface SuggestedUser {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  isVerified: boolean;
  isFollowing: boolean;
  bio: string;
}

export interface UserProfile {
  name: string;
  handle: string;
  avatar: string;
  banner: string;
  bio: string;
  location: string;
  joinedDate: string;
  followingCount: string;
  followersCount: string;
  postsCount: number;
}

export interface PostComment {
  id: string;
  postId: string;
  authorName: string;
  authorHandle: string;
  authorAvatar: string;
  content: string;
  time: string;
  likesCount: number;
  likedByMe: boolean;
}

