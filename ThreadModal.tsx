import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Send, Heart, Smile, Award, Sparkles, MessageSquare } from 'lucide-react';
import { Post, PostComment, UserProfile } from '../types';
import { playHeartChime, playTick, playPublishSound } from '../utils/audio';

interface ThreadModalProps {
  isOpen: boolean;
  onClose: () => void;
  post: Post | null;
  comments: PostComment[];
  userProfile: UserProfile;
  onAddComment: (postId: string, text: string) => void;
  onToggleCommentLike: (commentId: string) => void;
}

export default function ThreadModal({
  isOpen,
  onClose,
  post,
  comments,
  userProfile,
  onAddComment,
  onToggleCommentLike,
}: ThreadModalProps) {
  const [replyText, setReplyText] = useState('');
  const [showEmojis, setShowEmojis] = useState(false);

  if (!isOpen || !post) return null;

  const postComments = comments.filter((c) => c.postId === post.id);

  const handleSubmitReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    
    onAddComment(post.id, replyText);
    setReplyText('');
    setShowEmojis(false);
  };

  const insertEmoji = (emoji: string) => {
    setReplyText((prev) => prev + emoji);
    setShowEmojis(false);
    playTick();
  };

  const handleToggleLikeWithSound = (commentId: string) => {
    onToggleCommentLike(commentId);
    playHeartChime();
  };

  const renderContentText = (content: string) => {
    const tokens = content.split(/(\s+)/);
    return tokens.map((token, i) => {
      if (token.startsWith('#')) {
        return (
          <span key={i} className="text-frenchy-primary-dim font-semibold">
            {token}
          </span>
        );
      }
      return <span key={i}>{token}</span>;
    });
  };

  const emojis = ['⚡', '📐', '✨', '💻', '🔥', '🤖', '👾', '🎨', '🚀', '💯'];

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-end justify-center sm:items-center p-0 sm:p-4 outline-none" id="thread-modal-overlay">
      <motion.div
        initial={{ opacity: 0, y: '100%' }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        id="thread-modal-container"
        className="bg-frenchy-surface border-t sm:border border-frenchy-border-subtle w-full max-w-xl rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh] sm:max-h-[85vh]"
      >
        {/* Header toolbar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-frenchy-border-subtle bg-frenchy-surface-container/40">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4.5 h-4.5 text-frenchy-primary animate-pulse" />
            <span className="font-display font-extrabold text-sm uppercase tracking-wide text-white">
              Discussion Thread
            </span>
          </div>
          <button
            onClick={() => {
              playTick();
              onClose();
            }}
            className="text-frenchy-muted hover:text-white p-1.5 hover:bg-frenchy-surface-elevated rounded-full transition-colors cursor-pointer"
            id="close-thread-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable conversation section */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar">
          {/* PARENT POST */}
          <div className="border-b border-frenchy-border-subtle/50 pb-5 space-y-3" id="thread-parent-post">
            <div className="flex gap-3">
              <img
                src={post.authorAvatar}
                alt={post.authorName}
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-full object-cover border border-frenchy-border-subtle"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-white text-[15px] truncate">
                    {post.authorName}
                  </span>
                  {(post.authorName === 'Julian Vane' || post.authorName === 'frenchy' || post.isFrenchySelf) && (
                    <Award className="w-3.5 h-3.5 text-frenchy-primary" fill="currentColor" />
                  )}
                  <span className="text-frenchy-muted text-xs truncate">
                    {post.authorHandle}
                  </span>
                </div>
                <div className="text-frenchy-muted text-xs mt-0.5">{post.time} • Frenchy Web Spec</div>
              </div>
            </div>

            {/* Post text */}
            <p className="text-white text-[16px] leading-relaxed break-words whitespace-pre-line select-text">
              {renderContentText(post.content)}
            </p>

            {/* Post Attached Media */}
            {post.image && (
              <div className="rounded-lg overflow-hidden border border-frenchy-border-subtle max-h-64 mt-2">
                <img
                  src={post.image}
                  alt="Thread media preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {/* DISCUSSION / COMMENTS LIST */}
          <div className="space-y-4" id="thread-replies-list">
            <span className="text-[11px] font-mono font-bold text-frenchy-muted uppercase tracking-wider block">
              Replies ({postComments.length})
            </span>

            {postComments.map((comment) => (
              <motion.div
                key={comment.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3 items-start bg-frenchy-surface-container/10 p-3.5 rounded-xl border border-frenchy-border-subtle/25"
                id={`comment-row-${comment.id}`}
              >
                <img
                  src={comment.authorAvatar}
                  alt={comment.authorName}
                  referrerPolicy="no-referrer"
                  className="w-8.5 h-8.5 rounded-full object-cover border border-frenchy-border-subtle/50 flex-shrink-0"
                />
                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="font-bold text-white text-[13.5px] truncate hover:underline cursor-pointer">
                        {comment.authorName}
                      </span>
                      {(comment.authorName === 'frenchy' || comment.authorHandle === '@frenchy_official') && (
                        <Award className="w-3.5 h-3.5 text-frenchy-primary" fill="currentColor" />
                      )}
                      <span className="text-frenchy-muted text-xs truncate">
                        {comment.authorHandle}
                      </span>
                      <span className="text-frenchy-muted text-xs">•</span>
                      <span className="text-frenchy-muted text-xs flex-shrink-0">{comment.time}</span>
                    </div>
                    
                    {/* Reply Like Toggle */}
                    <button
                      onClick={() => handleToggleLikeWithSound(comment.id)}
                      className={`text-xs flex items-center gap-1 transition-colors cursor-pointer focus:outline-none p-1 rounded hover:bg-rose-500/10 ${
                        comment.likedByMe ? 'text-rose-500 font-bold' : 'text-frenchy-muted hover:text-rose-500'
                      }`}
                      id={`comment-like-btn-${comment.id}`}
                    >
                      <Heart className="w-3 h-3" fill={comment.likedByMe ? 'currentColor' : 'none'} />
                      <span className="font-mono text-[10.5px]">{comment.likesCount}</span>
                    </button>
                  </div>
                  <p className="text-white text-[14px] leading-relaxed break-words whitespace-pre-line">
                    {comment.content}
                  </p>
                </div>
              </motion.div>
            ))}

            {postComments.length === 0 && (
              <div className="flex flex-col items-center justify-center py-8 text-center text-frenchy-muted border border-dashed border-frenchy-border-subtle/30 rounded-xl" id="empty-comments-box">
                <Smile className="w-8 h-8 text-frenchy-border-subtle/60 mb-2" />
                <span className="text-white font-bold text-sm">No replies yet</span>
                <span className="text-xs max-w-xs mt-1">Be the first to share your perspective with this designer!</span>
              </div>
            )}
          </div>
        </div>

        {/* Dynamic Reply Input controls */}
        <form onSubmit={handleSubmitReply} className="p-4 border-t border-frenchy-border-subtle bg-frenchy-bg/95 backdrop-blur flex flex-col gap-3 sticky bottom-0" id="thread-composer-form">
          <div className="flex items-center gap-2 text-xs text-frenchy-muted pl-1">
            <span>Replying to</span>
            <span className="text-frenchy-primary font-semibold font-mono">{post.authorHandle}</span>
          </div>

          <div className="flex gap-2.5 items-end relative">
            <img
              src={userProfile.avatar}
              alt={userProfile.name}
              referrerPolicy="no-referrer"
              className="w-9 h-9 rounded-full border border-frenchy-border-subtle object-cover hidden sm:block mb-1"
            />
            
            <div className="flex-1 relative">
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value.substring(0, 140))}
                placeholder={`Write your designerly reply...`}
                className="w-full bg-frenchy-surface-elevated text-white border border-frenchy-border-subtle/70 focus:border-frenchy-primary text-sm py-2.5 pl-3 pr-10 rounded-xl outline-none transition-colors focus:outline-none"
                id="thread-reply-input"
              />
              
              {/* Emoji quick entry icon */}
              <button
                type="button"
                onClick={() => {
                  playTick();
                  setShowEmojis(!showEmojis);
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-frenchy-muted hover:text-white p-1 rounded-full hover:bg-frenchy-surface transition-all cursor-pointer"
              >
                <Smile className="w-4 h-4" />
              </button>

              {/* Emoji popover */}
              {showEmojis && (
                <div className="absolute bottom-12 right-0 bg-frenchy-surface-container border border-frenchy-border-subtle rounded-lg p-2 flex gap-1 shadow-xl z-20">
                  {emojis.map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() => insertEmoji(em)}
                      className="text-base hover:scale-125 transition-transform p-1 cursor-pointer"
                    >
                      {em}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={!replyText.trim()}
              className={`p-2.5 rounded-xl transition-all font-bold flex items-center justify-center ${
                replyText.trim()
                  ? 'bg-frenchy-primary hover:bg-frenchy-primary-hover text-white shadow-md shadow-frenchy-primary/20 cursor-pointer'
                  : 'bg-frenchy-surface-elevated text-frenchy-muted cursor-not-allowed border border-frenchy-border-subtle/30'
              }`}
              id="thread-send-reply-btn"
            >
              <Send className="w-4.5 h-4.5" />
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
