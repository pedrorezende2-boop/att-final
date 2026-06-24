import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Calendar, ArrowLeft, MoreHorizontal, Award, MessageSquare, Repeat, Heart, BarChart2 } from 'lucide-react';
import { Post, UserProfile } from '../types';
import { playHeartChime, playWhoosh, playTick } from '../utils/audio';

interface ProfileTabProps {
  userProfile: UserProfile;
  frenchyPosts: Post[];
  allPosts: Post[];
  onToggleLike: (id: string) => void;
  onToggleRetweet: (id: string) => void;
  onOpenEditProfile: () => void;
  onGoBackToHome: () => void;
  onSelectPost: (post: Post) => void;
}

export default function ProfileTab({
  userProfile,
  frenchyPosts,
  allPosts,
  onToggleLike,
  onToggleRetweet,
  onOpenEditProfile,
  onGoBackToHome,
  onSelectPost,
}: ProfileTabProps) {
  const [activeProfileSubTab, setActiveProfileSubTab] = useState<'posts' | 'replies' | 'media' | 'likes'>('posts');

  // Multi-tier filtering for high-fidelity profile sub-tabs
  const getSubTabPosts = (): Post[] => {
    switch (activeProfileSubTab) {
      case 'posts':
        // Only Frenchy-authored posts
        return frenchyPosts;
      case 'replies':
        // Frenchy posts that look like replies or comments
        return frenchyPosts.filter(p => p.content.includes('@') || p.repliedTo || p.id === 'f2');
      case 'media':
        // Frenchy posts containing image attachments
        return frenchyPosts.filter(p => p.image);
      case 'likes':
        // Any post that has been liked by the current user
        return allPosts.filter(p => p.likedByMe);
      default:
        return frenchyPosts;
    }
  };

  const activePosts = getSubTabPosts();

  return (
    <div className="w-full flex flex-col pb-24" id="profile-tab-container">
      {/* Top Header Row with dynamic Post count */}
      <div className="sticky top-0 bg-frenchy-bg/95 backdrop-blur-sm p-3.5 border-b border-frenchy-border-subtle z-10 flex items-center gap-6">
        <button
          onClick={onGoBackToHome}
          className="text-white hover:bg-frenchy-surface-elevated p-2 rounded-full transition-colors cursor-pointer"
          id="profile-back-arrow"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex flex-col">
          <h2 className="text-white font-extrabold text-[17px] leading-tight flex items-center gap-1">
            {userProfile.name}
            <Award className="w-[15px] h-[15px] text-frenchy-primary" fill="currentColor" />
          </h2>
          <span className="text-frenchy-muted text-xs font-mono">
            {frenchyPosts.length} Posts
          </span>
        </div>
      </div>

      {/* Hero Cover Banner Image */}
      <div className="relative h-44 md:h-52 overflow-hidden bg-frenchy-surface-elevated" id="profile-cover-banner">
        <img
          src={userProfile.banner}
          alt="Frenchy's neon cover banner"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Profile Overlapping Avatar & Metadata Block */}
      <div className="px-4 relative flex flex-col pt-3" id="profile-meta-block">
        {/* Absolute Floating Profile Circle */}
        <div className="absolute -top-[52px] left-4">
          <div className="relative">
            <img
              src={userProfile.avatar}
              alt={userProfile.name}
              referrerPolicy="no-referrer"
              className="w-[92px] h-[92px] md:w-26 md:h-26 rounded-full object-cover border-[3.5px] border-frenchy-bg bg-frenchy-bg shadow-lg cursor-pointer hover:brightness-105 transition-all"
            />
            <div className="absolute bottom-1 right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-frenchy-bg" title="Online" />
          </div>
        </div>

        {/* Right side floating buttons */}
        <div className="flex justify-end gap-2 items-center min-h-[44px]">
          <button
            id="edit-profile-btn"
            onClick={onOpenEditProfile}
            className="px-5 py-2.5 rounded-full border border-frenchy-border-subtle text-white font-bold text-xs hover:bg-frenchy-surface-elevated transition-colors cursor-pointer outline-none focus:outline-none"
          >
            Edit Profile
          </button>
          
          <button 
            className="p-2 border border-frenchy-border-subtle text-white hover:bg-frenchy-surface-elevated rounded-full transition-colors"
            id="profile-options-btn"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>

        {/* Name and Handle tag */}
        <div className="mt-4 flex flex-col gap-0.5">
          <h1 className="text-white font-display font-extrabold text-2xl tracking-tight leading-none flex items-center gap-1.5">
            {userProfile.name}
            <Award className="w-[18px] h-[18px] text-frenchy-primary" fill="currentColor" />
          </h1>
          <span className="text-frenchy-muted text-sm font-mono">{userProfile.handle}</span>
        </div>

        {/* Bio content */}
        <p className="text-white font-sans text-[15px] leading-relaxed mt-3 break-words">
          {userProfile.bio.split(/(#\w+)/g).map((word, wIdx) => {
            if (word.startsWith('#')) {
              return (
                <span key={wIdx} className="text-frenchy-primary-dim font-semibold hover:underline cursor-pointer">
                  {word}
                </span>
              );
            }
            return word;
          })}
        </p>

        {/* Meta data parameters (Location, joined status) */}
        <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3.5 text-frenchy-muted text-xs font-medium">
          <div className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-frenchy-primary-dim" />
            <span>{userProfile.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-frenchy-primary-dim" />
            <span>{userProfile.joinedDate}</span>
          </div>
        </div>

        {/* Stats segment (Followers counting) */}
        <div className="flex gap-4 mt-3.5 pb-4 border-b border-frenchy-border-subtle text-sm">
          <div className="hover:underline cursor-pointer">
            <span className="font-extrabold text-white">{userProfile.followingCount}</span>{' '}
            <span className="text-frenchy-muted">Following</span>
          </div>
          <div className="hover:underline cursor-pointer" id="followers-stat">
            <span className="font-extrabold text-white">{userProfile.followersCount}</span>{' '}
            <span className="text-frenchy-muted">Followers</span>
          </div>
        </div>
      </div>

      {/* Mini tabs system */}
      <div className="flex border-b border-frenchy-border-subtle" id="profile-tabs">
        {(['posts', 'replies', 'media', 'likes'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveProfileSubTab(tab)}
            id={`profile-subtab-${tab}`}
            className="flex-1 py-3 text-xs md:text-sm font-bold relative capitalize focus:outline-none cursor-pointer"
          >
            <span className={activeProfileSubTab === tab ? 'text-white' : 'text-frenchy-muted'}>
              {tab}
            </span>
            {activeProfileSubTab === tab && (
              <motion.div
                layoutId="profile-underline"
                className="absolute bottom-0 left-4 right-4 h-[3px] bg-frenchy-primary rounded-full"
              />
            )}
          </button>
        ))}
      </div>

      {/* Tab content feeds */}
      <div className="flex flex-col" id="profile-posts-feed">
        <AnimatePresence mode="popLayout">
          {activePosts.map((post, idx) => (
            <motion.div
              key={post.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="border-b border-frenchy-border-subtle p-4 hover:bg-frenchy-surface-container/25 flex gap-3 cursor-pointer"
              id={`profile-post-${post.id}`}
              onClick={() => {
                playTick();
                onSelectPost(post);
              }}
            >
              {/* Profile sub-post details */}
              <div className="flex-shrink-0">
                <img
                  src={post.authorAvatar}
                  alt={post.authorName}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-frenchy-border-subtle"
                />
              </div>

              <div className="flex-1 min-w-0 flex flex-col gap-1">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-white hover:underline truncate text-sm">
                    {post.authorName}
                  </span>
                  <Award className="w-[13px] h-[13px] text-frenchy-primary" fill="currentColor" />
                  <span className="text-frenchy-muted text-xs truncate">
                    {post.authorHandle}
                  </span>
                  <span className="text-frenchy-muted text-xs">•</span>
                  <span className="text-frenchy-muted text-xs truncate">{post.time}</span>
                </div>

                <p className="text-white text-[14px] leading-relaxed break-words">
                  {post.content.split(/(#\w+)/g).map((word, wIdx) => {
                    if (word.startsWith('#')) {
                      return (
                        <span 
                          key={wIdx} 
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                          className="text-frenchy-primary-dim font-semibold hover:underline cursor-pointer"
                        >
                          {word}
                        </span>
                      );
                    }
                    return word;
                  })}
                </p>

                {post.image && (
                  <div className="mt-2.5 overflow-hidden rounded-lg border border-frenchy-border-subtle max-h-80">
                    <img
                      src={post.image}
                      alt="Profile attachment"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Metrics buttons footer */}
                <div className="flex items-center justify-between text-frenchy-muted mt-3 max-w-md pr-2">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      playTick();
                      onSelectPost(post);
                    }}
                    className="flex items-center gap-1.5 hover:text-frenchy-primary text-xs py-1 focus:outline-none cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span className="font-mono">{post.commentsCount}</span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playWhoosh();
                      onToggleRetweet(post.id);
                    }}
                    className={`flex items-center gap-1.5 transition-colors text-xs py-1 focus:outline-none cursor-pointer ${
                      post.retweetedByMe ? 'text-emerald-400 font-semibold' : 'hover:text-emerald-400'
                    }`}
                  >
                    <Repeat className="w-3.5 h-3.5" />
                    <span className="font-mono">{post.retweetsCount}</span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playHeartChime();
                      onToggleLike(post.id);
                    }}
                    className={`flex items-center gap-1.5 transition-colors text-xs py-1 focus:outline-none cursor-pointer ${
                      post.likedByMe ? 'text-rose-500 font-semibold' : 'hover:text-rose-500'
                    }`}
                  >
                    <Heart className="w-3.5 h-3.5" fill={post.likedByMe ? 'currentColor' : 'none'} />
                    <span className="font-mono">{post.likesCount}</span>
                  </button>

                  <div className="flex items-center gap-1 text-xs">
                    <BarChart2 className="w-3.5 h-3.5" />
                    <span className="font-mono">{post.viewsCount}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {activePosts.length === 0 && (
          <div className="flex flex-col items-center justify-center p-12 text-center" id="empty-profile-sub-fallback">
            <Calendar className="w-12 h-12 text-frenchy-border-subtle mb-3" />
            <span className="text-white font-bold text-sm">Nothing to showcase here</span>
            <p className="text-frenchy-muted text-xs max-w-xs mt-1">
              {activeProfileSubTab === 'likes' 
                ? 'Like other posts across the feed tabs to compile a list of favorites!'
                : 'Keep creating and interacting with posts to populate this area.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
