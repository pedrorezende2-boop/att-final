import { Post, Notification, Trend, SuggestedUser, UserProfile } from './types';

export const INITIAL_USER_PROFILE: UserProfile = {
  name: 'frenchy',
  handle: '@frenchy_official',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80',
  banner: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&h=450&q=80',
  bio: 'Digital Architect & Visual Storyteller. Exploring the intersection of minimalism and real-time interaction. #Web3 #DesignOps',
  location: 'Paris, France',
  joinedDate: 'Joined June 2021',
  followingCount: '1.2k',
  followersCount: '45.8k',
  postsCount: 1248
};

export const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    authorName: 'Zoe Vance',
    authorHandle: '@zvance',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&h=400&q=80',
    time: '2h',
    content: 'Just deployed the new frenchy micro-interactions. The feedback loop on the dark mode transitions is feeling incredibly snappy. ⚡ #uidesign #webdev',
    commentsCount: 24,
    retweetsCount: 12,
    likesCount: 142,
    viewsCount: '12.5k',
    likedByMe: false,
    retweetedByMe: false
  },
  {
    id: '2',
    authorName: 'Marcus Chen',
    authorHandle: '@m_chen',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80',
    time: '5h',
    content: 'London looks absolutely stunning tonight from the 42nd floor. The city lights hitting the rain-slicked streets is pure cyberpunk vibes. 🏙️',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=80',
    commentsCount: 8,
    retweetsCount: 4,
    likesCount: 89,
    viewsCount: '3.1k',
    likedByMe: true, // Shown pink in the mockup!
    retweetedByMe: false
  },
  {
    id: '3',
    authorName: 'Liam Park',
    authorHandle: '@liampark',
    authorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&h=400&q=80',
    time: '8h',
    content: "The evolution of information density in UI is fascinating. We went from crowded portals to whitespace-heavy apps, and now we're circling back to high-density feeds that actually respect the user's scanning speed. 📐",
    commentsCount: 45,
    retweetsCount: 31,
    likesCount: 512,
    viewsCount: '42k',
    likedByMe: false,
    retweetedByMe: false
  },
  // Frenchy's original profile posts (also included in general list or when profile is shown)
  {
    id: 'f1',
    authorName: 'frenchy',
    authorHandle: '@frenchy_official',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80',
    time: '2h',
    content: "The future of UI isn't just about how it looks, but how it feels in motion. High-density information shouldn't mean high-density stress.",
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80',
    commentsCount: 24,
    retweetsCount: 112,
    likesCount: 842,
    viewsCount: '12k',
    likedByMe: false,
    retweetedByMe: false,
    isFrenchySelf: true
  },
  {
    id: 'f2',
    authorName: 'frenchy',
    authorHandle: '@frenchy_official',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&h=400&q=80',
    time: '5h',
    content: 'Just updated the design system tokens for the dark mode. The new #141122 base feels much more premium than standard black. Thoughts?',
    commentsCount: 8,
    retweetsCount: 45,
    likesCount: 312,
    viewsCount: '5.4k',
    likedByMe: false,
    retweetedByMe: false,
    isFrenchySelf: true
  }
];

export const INITIAL_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    type: 'like',
    senderName: 'Elena Rose',
    senderAvatar: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
    ],
    text: 'Elena Rose and 2 others liked your post',
    previewContent: 'Designing the future of real-time microblogging requires a balance of speed and density. #DesignSystem #UI',
    time: '34m'
  },
  {
    id: 'n2',
    type: 'follow',
    senderName: 'Marcus Chen',
    senderHandle: '@m_chen',
    senderAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    text: 'Marcus Chen followed you',
    previewContent: 'Creative Director at DesignStudio',
    time: '1h'
  },
  {
    id: 'n3',
    type: 'reply',
    senderName: 'Sarah Jenkins',
    senderHandle: '@sarahj',
    senderAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80',
    text: 'Replying to @frenchy',
    previewContent: 'I love the focus on information density here. The dark-mode-first approach really makes those blue accents pop!',
    time: '2h',
    commentDetails: {
      commentsCount: 4,
      retweetsCount: 12,
      likesCount: 48,
      likedByMe: false,
      retweetedByMe: false
    }
  },
  {
    id: 'n4',
    type: 'like_reply',
    senderName: '15 people',
    senderAvatar: '+15',
    text: '15 people liked your reply',
    previewContent: '"Consistency is the soul of UI design."',
    time: '4h'
  }
];

export const INITIAL_TRENDS: Trend[] = [
  {
    id: 't1',
    category: 'Technology • Trending',
    topic: '#QuantumComputing',
    postsCount: '42.5K Posts'
  },
  {
    id: 't2',
    category: 'Sports • Trending',
    topic: '#ChampionshipSunday',
    postsCount: '128K Posts'
  },
  {
    id: 't3',
    category: 'Politics • Trending',
    topic: 'Global Summit 2024',
    postsCount: 'Trending with #WorldFuture'
  }
];

export const INITIAL_SUGGESTED_USERS: SuggestedUser[] = [
  {
    id: 'su1',
    name: 'Julian Vane',
    handle: '@jv_design',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80',
    isVerified: true,
    isFollowing: false,
    bio: 'Fascinated by high-density grid structures and elegant animations.'
  },
  {
    id: 'su2',
    name: 'Elena Rossi',
    handle: '@elena_ai',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
    isVerified: false,
    isFollowing: false,
    bio: 'Building neural architecture visuals and exploring cyberpunk color theory.'
  }
];
