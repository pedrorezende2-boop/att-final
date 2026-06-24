import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Search, Bell, User, Settings, Sparkles, Award } from 'lucide-react';

import { Post, Notification, SuggestedUser, UserProfile, Trend, PostComment } from './types';
import {
  INITIAL_POSTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_TRENDS,
  INITIAL_SUGGESTED_USERS,
  INITIAL_USER_PROFILE,
} from './data';
import { INITIAL_COMMENTS } from './utils/commentsData';

import FeedTab from './components/FeedTab';
import SearchTab from './components/SearchTab';
import NotificationsTab from './components/NotificationsTab';
import ProfileTab from './components/ProfileTab';
import ComposePostModal from './components/ComposePostModal';
import EditProfileModal from './components/EditProfileModal';
import SettingsModal from './components/SettingsModal';
import ThreadModal from './components/ThreadModal';
import { playTick, playHeartChime, playPublishSound, playWhoosh, playGlitchSound } from './utils/audio';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<'home' | 'search' | 'notifications' | 'profile'>('home');
  
  // Storage State
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('frenchy_posts');
    return saved ? JSON.parse(saved) : INITIAL_POSTS;
  });

  const [notifications, setNotifications] = useState<Notification[]>(() => {
    const saved = localStorage.getItem('frenchy_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [suggestedUsers, setSuggestedUsers] = useState<SuggestedUser[]>(() => {
    const saved = localStorage.getItem('frenchy_suggested_users');
    return saved ? JSON.parse(saved) : INITIAL_SUGGESTED_USERS;
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('frenchy_user_profile');
    return saved ? JSON.parse(saved) : INITIAL_USER_PROFILE;
  });

  const [comments, setComments] = useState<PostComment[]>(() => {
    const saved = localStorage.getItem('frenchy_comments');
    return saved ? JSON.parse(saved) : INITIAL_COMMENTS;
  });

  const [selectedPostForThread, setSelectedPostForThread] = useState<Post | null>(null);

  const [searchQuery, setSearchQuery] = useState('');
  const [hashtagFilter, setHashtagFilter] = useState<string | null>(null);

  // Modals Toggler State
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Synchronize localStorage
  useEffect(() => {
    localStorage.setItem('frenchy_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('frenchy_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('frenchy_suggested_users', JSON.stringify(suggestedUsers));
  }, [suggestedUsers]);

  useEffect(() => {
    localStorage.setItem('frenchy_user_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('frenchy_comments', JSON.stringify(comments));
  }, [comments]);

  // Clean Reset Handler
  const handleResetData = () => {
    playGlitchSound();
    localStorage.removeItem('frenchy_posts');
    localStorage.removeItem('frenchy_notifications');
    localStorage.removeItem('frenchy_suggested_users');
    localStorage.removeItem('frenchy_user_profile');
    localStorage.removeItem('frenchy_comments');
    setPosts(INITIAL_POSTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setSuggestedUsers(INITIAL_SUGGESTED_USERS);
    setUserProfile(INITIAL_USER_PROFILE);
    setComments(INITIAL_COMMENTS);
    setSearchQuery('');
    setHashtagFilter(null);
    setActiveTab('home');
  };

  // Toggle like states
  const handleToggleLike = (postId: string) => {
    setPosts(prev =>
      prev.map(post => {
        if (post.id === postId) {
          const liked = !post.likedByMe;
          return {
            ...post,
            likedByMe: liked,
            likesCount: liked ? post.likesCount + 1 : Math.max(0, post.likesCount - 1),
          };
        }
        return post;
      })
    );
  };

  // Toggle retweet / repost states
  const handleToggleRetweet = (postId: string) => {
    setPosts(prev =>
      prev.map(post => {
        if (post.id === postId) {
          const retweeted = !post.retweetedByMe;
          return {
            ...post,
            retweetedByMe: retweeted,
            retweetsCount: retweeted ? post.retweetsCount + 1 : Math.max(0, post.retweetsCount - 1),
          };
        }
        return post;
      })
    );
  };

  // Toggle follow status in Discover who-to-follow section
  const handleToggleFollow = (userId: string) => {
    setSuggestedUsers(prev =>
      prev.map(u => {
        if (u.id === userId) {
          const nextFollowing = !u.isFollowing;
          
          // Show simulated Toast or status
          return { ...u, isFollowing: nextFollowing };
        }
        return u;
      })
    );
  };

  // Toggle follow status in Notifications section for quick followbacks
  const handleToggleNotificationFollow = (handle: string) => {
    // Check if the handle corresponds to any user in suggested list
    const foundInSuggestions = suggestedUsers.some(u => u.handle === handle);
    if (foundInSuggestions) {
      setSuggestedUsers(prev =>
        prev.map(u => (u.handle === handle ? { ...u, isFollowing: !u.isFollowing } : u))
      );
    } else {
      // If not present, we can append them to the who-to-follow list as following
      setSuggestedUsers(prev => [
        ...prev,
        {
          id: `su_${Date.now()}`,
          name: handle.replace('@', ''),
          handle,
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150&q=80',
          isVerified: false,
          isFollowing: true,
          bio: 'Following back via Notifications interaction.',
        },
      ]);
    }
  };

  const isFollowingUser = (handle: string) => {
    const user = suggestedUsers.find(u => u.handle === handle);
    return user ? user.isFollowing : false;
  };

  // Publish a newly drafted post
  const handlePublishPost = (text: string, image?: string) => {
    playPublishSound();
    const newPost: Post = {
      id: `post_${Date.now()}`,
      authorName: userProfile.name,
      authorHandle: userProfile.handle,
      authorAvatar: userProfile.avatar,
      time: 'Just now',
      content: text,
      image,
      commentsCount: 0,
      retweetsCount: 0,
      likesCount: 0,
      viewsCount: '1',
      likedByMe: false,
      retweetedByMe: false,
      isFrenchySelf: true,
    };

    setPosts(prev => [newPost, ...prev]);
    
    // Switch to profile tab or home feed to view live published card
    setActiveTab('home');
  };

  // Add a new comment to a post
  const handlePublishComment = (postId: string, text: string) => {
    playPublishSound();
    const newComment: PostComment = {
      id: `comment_${Date.now()}`,
      postId,
      authorName: userProfile.name,
      authorHandle: userProfile.handle,
      authorAvatar: userProfile.avatar,
      content: text,
      time: '1s',
      likesCount: 0,
      likedByMe: false,
    };

    setComments(prev => [...prev, newComment]);

    // Update post comments count
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const nextCount = p.commentsCount + 1;
          // If we have selected post open, update its temporary copy too
          if (selectedPostForThread && selectedPostForThread.id === postId) {
            setSelectedPostForThread({ ...selectedPostForThread, commentsCount: nextCount });
          }
          return { ...p, commentsCount: nextCount };
        }
        return p;
      })
    );
  };

  // Toggle liking of comments inside threads
  const handleToggleCommentLike = (commentId: string) => {
    setComments(prev =>
      prev.map(c => {
        if (c.id === commentId) {
          const nextLiked = !c.likedByMe;
          return {
            ...c,
            likedByMe: nextLiked,
            likesCount: nextLiked ? c.likesCount + 1 : Math.max(0, c.likesCount - 1),
          };
        }
        return c;
      })
    );
  };

  const handleSaveProfile = (updated: Partial<UserProfile>) => {
    setUserProfile(prev => ({
      ...prev,
      ...updated,
    }));

    // Update self-authored posts names / handles in the list automatically in real-time!
    setPosts(prev =>
      prev.map(post => {
        if (post.isFrenchySelf || post.authorHandle === userProfile.handle) {
          return {
            ...post,
            authorName: updated.name || post.authorName,
            authorHandle: updated.handle || post.authorHandle,
          };
        }
        return post;
      })
    );
  };

  // Trending topic click triggers active filter and redirects to feed
  const handleTrendClick = (topic: string) => {
    setHashtagFilter(topic);
    setActiveTab('home');
  };

  const handleSelectHashtag = (tag: string) => {
    setHashtagFilter(tag);
  };

  // Sub-filtering posts lists
  const getFilteredPosts = () => {
    let list = posts;
    
    if (hashtagFilter) {
      list = list.filter(p => p.content.toLowerCase().includes(hashtagFilter.toLowerCase()));
    } else if (searchQuery) {
      const query = searchQuery.toLowerCase();
      list = list.filter(
        p =>
          p.content.toLowerCase().includes(query) ||
          p.authorName.toLowerCase().includes(query) ||
          p.authorHandle.toLowerCase().includes(query)
      );
    }

    return list;
  };

  const filteredPosts = getFilteredPosts();

  // Filter self posts specifically for user profile view
  const frenchyPostsOnly = posts.filter(
    p => p.isFrenchySelf || p.authorHandle === userProfile.handle
  );

  return (
    <div className="min-h-screen bg-[#080616] text-white flex justify-center selection:bg-frenchy-primary selection:text-white" id="frenchy-app-root">
      
      {/* Central responsive device mockup panel */}
      <div className="w-full max-w-xl bg-[#141122] border-x border-frenchy-border-subtle flex flex-col min-h-screen relative shadow-2xl">
        
        {/* Top Header Layer (Shown context-dependently) */}
        {activeTab !== 'profile' && (
          <div className="flex items-center justify-between px-4 py-4 border-b border-frenchy-border-subtle bg-frenchy-surface/90 sticky top-0 z-20 backdrop-blur-md" id="app-top-header">
            {/* Custom Logo Brand */}
            <div className="flex items-center gap-3 select-none">
              {/* Frenchy Diagonal Ribbon Brand Cross SVG */}
              <div 
                className="w-10 h-10 bg-frenchy-primary hover:bg-frenchy-primary-hover flex items-center justify-center rounded cursor-pointer transition-transform active:scale-95"
                onClick={() => {
                  setHashtagFilter(null);
                  setSearchQuery('');
                  setActiveTab('home');
                }}
                id="top-brand-logo"
              >
                <svg viewBox="0 0 100 100" className="w-6 h-6 text-white" stroke="currentColor" strokeWidth="15" strokeLinecap="round">
                  <line x1="15" y1="15" x2="85" y2="85" />
                  <line x1="85" y1="15" x2="15" y2="85" />
                </svg>
              </div>
              <span className="font-display font-black text-2xl tracking-tighter text-white uppercase italic">
                frenchy
              </span>
            </div>

            {/* Quick Actions Header Section */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="text-frenchy-muted hover:text-white p-2.5 rounded-full hover:bg-frenchy-surface-elevated transition-colors cursor-pointer focus:outline-none"
                id="app-settings-trigger"
                title="Open Frenchy Specs"
              >
                <Settings className="w-5 h-5" />
              </button>

              <button
                onClick={() => setActiveTab('profile')}
                className="relative cursor-pointer focus:outline-none"
                id="app-profile-avatar-trigger"
              >
                <img
                  src={userProfile.avatar}
                  alt={userProfile.name}
                  referrerPolicy="no-referrer"
                  className="w-8.5 h-8.5 rounded-full object-cover border border-frenchy-border-subtle hover:brightness-110 transition-all"
                />
              </button>
            </div>
          </div>
        )}

        {/* Global Filter Indicator (dismissable hashtag) */}
        {hashtagFilter && activeTab === 'home' && (
          <div className="bg-frenchy-primary/10 border-b border-frenchy-border-subtle py-2 px-4 flex items-center justify-between text-xs font-mono font-bold" id="hashtag-banner">
            <span className="text-frenchy-primary-dim">
              Filter: {hashtagFilter}
            </span>
            <button
              onClick={() => setHashtagFilter(null)}
              className="px-2 py-0.5 rounded bg-frenchy-primary hover:bg-rose-500 font-sans text-white text-[11px] transition-colors cursor-pointer"
            >
              Clear filter
            </button>
          </div>
        )}

        {/* Core Tab Screen Viewport Layout */}
        <main className="flex-1 overflow-y-auto no-scrollbar" id="tab-viewport">
          <AnimatePresence mode="wait">
            {activeTab === 'home' && (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <FeedTab
                  posts={filteredPosts}
                  onToggleLike={handleToggleLike}
                  onToggleRetweet={handleToggleRetweet}
                  onOpenCompose={() => setIsComposeOpen(true)}
                  onSelectHashtag={handleSelectHashtag}
                  onSelectPost={setSelectedPostForThread}
                />
              </motion.div>
            )}

            {activeTab === 'search' && (
              <motion.div
                key="search"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <SearchTab
                  trends={INITIAL_TRENDS}
                  suggestedUsers={suggestedUsers}
                  onToggleFollow={handleToggleFollow}
                  onTrendClick={handleTrendClick}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                />
              </motion.div>
            )}

            {activeTab === 'notifications' && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <NotificationsTab
                  notifications={notifications}
                  onToggleNotificationFollow={handleToggleNotificationFollow}
                  isFollowingUser={isFollowingUser}
                />
              </motion.div>
            )}

            {activeTab === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <ProfileTab
                  userProfile={userProfile}
                  frenchyPosts={frenchyPostsOnly}
                  allPosts={posts}
                  onToggleLike={handleToggleLike}
                  onToggleRetweet={handleToggleRetweet}
                  onOpenEditProfile={() => setIsEditProfileOpen(true)}
                  onGoBackToHome={() => setActiveTab('home')}
                  onSelectPost={setSelectedPostForThread}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Absolute Floating Creative CTA '+' Action Button (Only on Home and Notifications Tabs) */}
        {(activeTab === 'home' || activeTab === 'notifications') && (
          <motion.button
            id="floating-plus-cta"
            onClick={() => setIsComposeOpen(true)}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="absolute bottom-20 right-5 w-14 h-14 bg-frenchy-primary hover:bg-frenchy-primary-hover rounded-full flex items-center justify-center text-white shadow-xl glow-primary cursor-pointer border border-white/5 focus:outline-none z-30"
          >
            {activeTab === 'notifications' ? (
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            )}
          </motion.button>
        )}

        {/* Persistent Bottom Tab Navigation Bar */}
        <nav className="border-t border-frenchy-border-subtle bg-frenchy-bg/95 backdrop-blur-md flex py-2 justify-around sticky bottom-0 left-0 right-0 z-40" id="app-bottom-nav">
          <button
            id="nav-tab-home"
            onClick={() => {
              playTick();
              setHashtagFilter(null);
              setActiveTab('home');
            }}
            className={`flex flex-col items-center gap-1 py-1.5 px-4 cursor-pointer focus:outline-none relative transition-colors ${
              activeTab === 'home' ? 'text-frenchy-primary' : 'text-frenchy-muted hover:text-white'
            }`}
          >
            <Home className="w-[22px] h-[22px]" />
            {activeTab === 'home' && (
              <motion.div layoutId="nav-glow-indicator" className="absolute -bottom-1 w-4 h-1 rounded-t bg-frenchy-primary" />
            )}
          </button>

          <button
            id="nav-tab-search"
            onClick={() => {
              playTick();
              setHashtagFilter(null);
              setActiveTab('search');
            }}
            className={`flex flex-col items-center gap-1 py-1.5 px-4 cursor-pointer focus:outline-none relative transition-colors ${
              activeTab === 'search' ? 'text-frenchy-primary' : 'text-frenchy-muted hover:text-white'
            }`}
          >
            <Search className="w-[22px] h-[22px]" />
            {activeTab === 'search' && (
              <motion.div layoutId="nav-glow-indicator" className="absolute -bottom-1 w-4 h-1 rounded-t bg-frenchy-primary" />
            )}
          </button>

          <button
            id="nav-tab-notifications"
            onClick={() => {
              playTick();
              setActiveTab('notifications');
            }}
            className={`flex flex-col items-center gap-1 py-1.5 px-4 cursor-pointer focus:outline-none relative transition-colors ${
              activeTab === 'notifications' ? 'text-frenchy-primary' : 'text-frenchy-muted hover:text-white'
            }`}
          >
            {/* Notifications badge */}
            <div className="relative">
              <Bell className="w-[22px] h-[22px]" />
              <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-rose-600 rounded-full border border-[#080616]" />
            </div>
            {activeTab === 'notifications' && (
              <motion.div layoutId="nav-glow-indicator" className="absolute -bottom-1 w-4 h-1 rounded-t bg-frenchy-primary" />
            )}
          </button>

          <button
            id="nav-tab-profile"
            onClick={() => {
              playTick();
              setActiveTab('profile');
            }}
            className={`flex flex-col items-center gap-1 py-1.5 px-4 cursor-pointer focus:outline-none relative transition-colors ${
              activeTab === 'profile' ? 'text-frenchy-primary' : 'text-frenchy-muted hover:text-white'
            }`}
          >
            <User className="w-[22px] h-[22px]" />
            {activeTab === 'profile' && (
              <motion.div layoutId="nav-glow-indicator" className="absolute -bottom-1 w-4 h-1 rounded-t bg-frenchy-primary" />
            )}
          </button>
        </nav>

      </div>

      {/* Global Modals Systems */}
      <AnimatePresence>
        {isComposeOpen && (
          <ComposePostModal
            isOpen={isComposeOpen}
            onClose={() => setIsComposeOpen(false)}
            userProfile={userProfile}
            onPublishPost={handlePublishPost}
          />
        )}

        {isEditProfileOpen && (
          <EditProfileModal
            isOpen={isEditProfileOpen}
            onClose={() => setIsEditProfileOpen(false)}
            userProfile={userProfile}
            onSaveProfile={handleSaveProfile}
          />
        )}

        {isSettingsOpen && (
          <SettingsModal
            isOpen={isSettingsOpen}
            onClose={() => setIsSettingsOpen(false)}
            onResetData={handleResetData}
          />
        )}

        {selectedPostForThread !== null && (
          <ThreadModal
            isOpen={selectedPostForThread !== null}
            onClose={() => setSelectedPostForThread(null)}
            post={selectedPostForThread}
            comments={comments}
            userProfile={userProfile}
            onAddComment={handlePublishComment}
            onToggleCommentLike={handleToggleCommentLike}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
