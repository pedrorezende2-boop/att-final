import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Repeat, Heart, BarChart2, Share, CheckCircle2, ChevronDown, Award } from 'lucide-react';
import { Post } from '../types';
import { playHeartChime, playWhoosh, playTick } from '../utils/audio';

interface FeedTabProps {
  posts: Post[];
  onToggleLike: (id: string) => void;
  onToggleRetweet: (id: string) => void;
  onOpenCompose: () => void;
  onSelectHashtag: (tag: string) => void;
  onSelectPost: (post: Post) => void;
}

export default function FeedTab({
  posts,
  onToggleLike,
  onToggleRetweet,
  onOpenCompose,
  onSelectHashtag,
  onSelectPost,
}: FeedTabProps) {
  
  // High fidelity renderer for post text content to highlight hashtags as blue links
  const renderContentText = (content: string) => {
    const tokens = content.split(/(\s+)/);
    return tokens.map((token, i) => {
      if (token.startsWith('#')) {
        return (
          <button
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              onSelectHashtag(token);
            }}
            className="text-frenchy-primary font-semibold hover:underline cursor-pointer"
            id={`hashtag-link-${i}`}
          >
            {token}
          </button>
        );
      }
      return <span key={i}>{token}</span>;
    });
  };

  return (
    <div className="w-full flex flex-col" id="feed-tab-container">
      <AnimatePresence mode="popLayout">
        {posts.map((post, idx) => (
          <motion.div
            key={post.id}
            id={`post-card-${post.id}`}
            layout
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25, delay: Math.min(idx * 0.05, 0.2) }}
            className="border-b border-frenchy-border-subtle p-4 hover:bg-frenchy-surface-container/25 transition-colors duration-150 flex gap-3 cursor-pointer"
            onClick={() => {
              playTick();
              onSelectPost(post);
            }}
          >
            {/* Left Avatar Column */}
            <div className="flex-shrink-0">
              <img
                src={post.authorAvatar}
                alt={post.authorName}
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-full object-cover border border-frenchy-border-subtle hover:brightness-110 transition-all cursor-pointer"
                id={`post-avatar-${post.id}`}
              />
            </div>

            {/* Right Content Column */}
            <div className="flex-1 min-w-0 flex flex-col gap-1">
              {/* Header Info */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="font-bold text-white hover:underline cursor-pointer truncate text-[15px]">
                    {post.authorName}
                  </span>
                  
                  {/* Verified badges for creators */}
                  {(post.authorName === 'Julian Vane' || post.authorName === 'frenchy' || post.id === 'f1') && (
                    <Award className="w-[14px] h-[14px] text-frenchy-primary flex-shrink-0" fill="currentColor" />
                  )}
                  
                  <span className="text-frenchy-muted text-sm truncate">
                    {post.authorHandle}
                  </span>
                  <span className="text-frenchy-muted text-sm">•</span>
                  <span className="text-frenchy-muted text-sm flex-shrink-0">
                    {post.time}
                  </span>
                </div>
                
                <button 
                  className="text-frenchy-muted hover:text-white p-1 rounded-full hover:bg-frenchy-surface-elevated transition-colors"
                  id={`post-options-${post.id}`}
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>

              {/* Main text content */}
              <p className="text-white text-[15px] leading-relaxed break-words whitespace-pre-line select-text">
                {renderContentText(post.content)}
              </p>

              {/* Content Attachment Image */}
              {post.image && (
                <div className="mt-3 overflow-hidden rounded-lg border border-frenchy-border-subtle max-h-96" id={`post-image-container-${post.id}`}>
                  <motion.img
                    src={post.image}
                    alt="Post media attachment"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover cursor-zoom-in hover:scale-[1.01] transition-transform duration-300"
                    whileTap={{ scale: 0.99 }}
                  />
                </div>
              )}

              {/* Metrics / Action Buttons Footer */}
              <div className="flex items-center justify-between text-frenchy-muted mt-3.5 max-w-lg pr-4" id={`post-actions-${post.id}`}>
                {/* Comments */}
                <button
                  type="button"
                  id={`btn-comment-${post.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    playTick();
                    onSelectPost(post);
                  }}
                  className="group flex items-center gap-2 text-[13px] font-medium hover:text-frenchy-primary transition-colors cursor-pointer py-1.5 focus:outline-none"
                >
                  <span className="p-1.5 rounded-full group-hover:bg-frenchy-primary/10 transition-colors">
                    <MessageSquare className="w-4 h-4" />
                  </span>
                  <span className="font-mono">{post.commentsCount}</span>
                </button>

                {/* Retweet / Repost */}
                <button
                  type="button"
                  id={`btn-retweet-${post.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    playWhoosh();
                    onToggleRetweet(post.id);
                  }}
                  className={`group flex items-center gap-2 text-[13px] font-medium transition-colors cursor-pointer py-1.5 focus:outline-none ${
                    post.retweetedByMe 
                      ? 'text-emerald-400 font-semibold' 
                      : 'hover:text-emerald-400'
                  }`}
                >
                  <span className={`p-1.5 rounded-full transition-colors ${
                    post.retweetedByMe 
                      ? 'bg-emerald-500/15' 
                      : 'group-hover:bg-emerald-500/10'
                  }`}>
                    <Repeat className={`w-4 h-4 transition-transform duration-300 ${post.retweetedByMe ? 'rotate-180' : ''}`} />
                  </span>
                  <span className="font-mono">{post.retweetsCount}</span>
                </button>

                {/* Like Button */}
                <button
                  type="button"
                  id={`btn-like-${post.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    playHeartChime();
                    onToggleLike(post.id);
                  }}
                  className={`group flex items-center gap-2 text-[13px] font-medium transition-colors cursor-pointer py-1.5 focus:outline-none ${
                    post.likedByMe 
                      ? 'text-rose-500 font-semibold' 
                      : 'hover:text-rose-500'
                  }`}
                >
                  <span className={`p-1.5 rounded-full transition-colors ${
                    post.likedByMe 
                      ? 'bg-rose-500/15' 
                      : 'group-hover:bg-rose-500/10'
                  }`}>
                    <Heart 
                      className="w-4 h-4 transition-transform duration-200" 
                      fill={post.likedByMe ? 'currentColor' : 'none'} 
                    />
                  </span>
                  <span className="font-mono">{post.likesCount}</span>
                </button>

                {/* Views */}
                <div className="flex items-center gap-2 text-[13px]">
                  <span className="p-1.5 rounded-full">
                    <BarChart2 className="w-4 h-4" />
                  </span>
                  <span className="font-mono">{post.viewsCount}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Edge-case container when no posts exist */}
      {posts.length === 0 && (
        <div className="flex flex-col items-center justify-center p-12 text-center" id="empty-feed-fallback">
          <Heart className="w-12 h-12 text-frenchy-border-subtle mb-4" />
          <h3 className="text-white font-bold text-lg mb-1">No posts found</h3>
          <p className="text-frenchy-muted text-sm max-w-xs mb-4">
            Try custom keywords or compose an original post with the floating (+) action button!
          </p>
          <button
            onClick={onOpenCompose}
            className="px-5 py-2 rounded-full bg-frenchy-primary hover:bg-frenchy-primary-hover font-bold text-white text-sm transition-colors cursor-pointer focus:ring-1 focus:ring-frenchy-primary-dim focus:outline-none"
            id="empty-feed-compose-btn"
          >
            Create first post
          </button>
        </div>
      )}
    </div>
  );
}
