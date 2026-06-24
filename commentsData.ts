import { PostComment } from '../types';

export const INITIAL_COMMENTS: PostComment[] = [
  {
    id: 'c1',
    postId: '1',
    authorName: 'Liam Park',
    authorHandle: '@liampark',
    authorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'Snappy is an understatement, Zoe. The transitions are absolutely butter! 🧈 The acceleration curve feels perfect.',
    time: '1h',
    likesCount: 14,
    likedByMe: false
  },
  {
    id: 'c2',
    postId: '1',
    authorName: 'Marcus Chen',
    authorHandle: '@m_chen',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'Unbelievably good. Let\'s prepare this to merge into the stable candidate branch today.',
    time: '45m',
    likesCount: 6,
    likedByMe: false
  },
  {
    id: 'c3',
    postId: '2',
    authorName: 'Zoe Vance',
    authorHandle: '@zvance',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'Incredible photograph, Marcus! Is that the Shard refracting in the wet pavement? Pure art.',
    time: '4h',
    likesCount: 18,
    likedByMe: true
  },
  {
    id: 'c4',
    postId: '2',
    authorName: 'Liam Park',
    authorHandle: '@liampark',
    authorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'Absolute neon masterpiece. That blue purple slate coloring is legendary.',
    time: '3h',
    likesCount: 9,
    likedByMe: false
  },
  {
    id: 'c5',
    postId: '3',
    authorName: 'frenchy',
    authorHandle: '@frenchy_official',
    authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'Density is the natural habitat of power users. Modern consumer apps coddle users with excessive spacing, whereas Frenchy respects scanning bandwidth.',
    time: '7h',
    likesCount: 34,
    likedByMe: true
  },
  {
    id: 'c6',
    postId: '3',
    authorName: 'Zoe Vance',
    authorHandle: '@zvance',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'Exactly! Good information hierarchy and typography can render extremely high density beautifully without clutter.',
    time: '6h',
    likesCount: 22,
    likedByMe: false
  },
  {
    id: 'c7',
    postId: 'f1',
    authorName: 'Liam Park',
    authorHandle: '@liampark',
    authorAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'This! Motion is a semantic layer. It shows cause and consequence, it is not just cheap paint.',
    time: '1h',
    likesCount: 41,
    likedByMe: false
  },
  {
    id: 'c8',
    postId: 'f2',
    authorName: 'Zoe Vance',
    authorHandle: '@zvance',
    authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'Obsessed with the background tint. It gives just enough slate warm temperature to avoid feeling like a lifeless void.',
    time: '4h',
    likesCount: 15,
    likedByMe: true
  },
  {
    id: 'c9',
    postId: 'f2',
    authorName: 'Marcus Chen',
    authorHandle: '@m_chen',
    authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80',
    content: 'Great contrast on the borders too. Contrast values calculated perfectly.',
    time: '3h',
    likesCount: 8,
    likedByMe: false
  }
];
