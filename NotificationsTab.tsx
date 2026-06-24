import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, UserPlus, MessageSquare, Repeat, Share, UserCheck, MoreHorizontal } from 'lucide-react';
import { Notification } from '../types';

interface NotificationsTabProps {
  notifications: Notification[];
  onToggleNotificationFollow: (handle: string) => void;
  isFollowingUser: (handle: string) => boolean;
}

export default function NotificationsTab({
  notifications,
  onToggleNotificationFollow,
  isFollowingUser,
}: NotificationsTabProps) {
  const [activeSubTab, setActiveSubTab] = useState<'all' | 'mentions'>('all');

  const filteredNotifications = activeSubTab === 'all' 
    ? notifications
    : notifications.filter(n => n.type === 'reply');

  return (
    <div className="w-full flex flex-col" id="notifications-tab-container">
      {/* Sub-Tabs: All vs Mentions */}
      <div className="flex border-b border-frenchy-border-subtle sticky top-0 bg-frenchy-bg/95 backdrop-blur-md z-10">
        <button
          onClick={() => setActiveSubTab('all')}
          className="flex-1 py-3.5 text-sm font-bold relative focus:outline-none cursor-pointer"
          id="notif-subtab-all"
        >
          <span className={activeSubTab === 'all' ? 'text-white' : 'text-frenchy-muted'}>
            All
          </span>
          {activeSubTab === 'all' && (
            <motion.div
              layoutId="notif-tabs-underline"
              className="absolute bottom-0 left-1/4 right-1/4 h-1 bg-frenchy-primary rounded-full"
            />
          )}
        </button>
        <button
          onClick={() => setActiveSubTab('mentions')}
          className="flex-1 py-3.5 text-sm font-bold relative focus:outline-none cursor-pointer"
          id="notif-subtab-mentions"
        >
          <span className={activeSubTab === 'mentions' ? 'text-white' : 'text-frenchy-muted'}>
            Mentions
          </span>
          {activeSubTab === 'mentions' && (
            <motion.div
              layoutId="notif-tabs-underline"
              className="absolute bottom-0 left-1/4 right-1/4 h-1 bg-frenchy-primary rounded-full"
            />
          )}
        </button>
      </div>

      {/* Notifications list wrapper */}
      <div className="flex flex-col divide-y divide-frenchy-border-subtle" id="notifications-list">
        <AnimatePresence mode="popLayout">
          {filteredNotifications.map((notif) => {
            const isIndividualLikedByMe = notif.commentDetails?.likedByMe;
            const isIndividualRetweetedByMe = notif.commentDetails?.retweetedByMe;

            return (
              <motion.div
                key={notif.id}
                id={`notification-card-${notif.id}`}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="p-4 hover:bg-frenchy-surface/40 transition-colors"
              >
                <div className="flex gap-4">
                  {/* Left Column: Notification Symbol Icon */}
                  <div className="flex-shrink-0 flex flex-col items-center pt-1" id={`notif-icon-col-${notif.id}`}>
                    {notif.type === 'like' && (
                      <Heart className="w-5 h-5 text-rose-500" fill="currentColor" />
                    )}
                    {notif.type === 'follow' && (
                      <UserPlus className="w-5 h-5 text-frenchy-primary-dim" />
                    )}
                    {notif.type === 'reply' && (
                      <MessageSquare className="w-5 h-5 text-frenchy-primary" />
                    )}
                    {notif.type === 'like_reply' && (
                      <div className="flex flex-col items-center gap-1">
                        <Heart className="w-5 h-5 text-rose-500" fill="currentColor" />
                        <span className="text-[10px] font-mono font-bold bg-[#2f2fe4] px-1 py-0.5 rounded text-white shadow-sm">
                          {notif.senderAvatar}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Right Column: notification details */}
                  <div className="flex-1 min-w-0 flex flex-col gap-2">
                    {/* Avatars */}
                    {notif.type === 'like' && Array.isArray(notif.senderAvatar) && (
                      <div className="flex -space-x-2.5 overflow-hidden">
                        {notif.senderAvatar.map((av, avIdx) => (
                          <img
                            key={avIdx}
                            src={av}
                            alt="Liker avatar"
                            referrerPolicy="no-referrer"
                            className="inline-block h-8 w-8 rounded-full ring-2 ring-frenchy-bg object-cover"
                          />
                        ))}
                      </div>
                    )}

                    {notif.type === 'follow' && typeof notif.senderAvatar === 'string' && (
                      <div className="flex items-center justify-between">
                        <img
                          src={notif.senderAvatar}
                          alt={notif.senderName}
                          referrerPolicy="no-referrer"
                          className="h-8 w-8 rounded-full border border-frenchy-border-subtle object-cover"
                        />
                        {/* Interactive follow back trigger */}
                        {notif.senderHandle && (
                          <button
                            id={`notif-follow-back-btn-${notif.id}`}
                            onClick={() => onToggleNotificationFollow(notif.senderHandle!)}
                            className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                              isFollowingUser(notif.senderHandle)
                                ? 'bg-frenchy-surface-elevated text-emerald-400 border border-emerald-400/30'
                                : 'bg-white text-black hover:bg-frenchy-primary-dim font-semibold'
                            } focus:outline-none cursor-pointer`}
                          >
                            {isFollowingUser(notif.senderHandle) ? 'Following' : 'Follow'}
                          </button>
                        )}
                      </div>
                    )}

                    {notif.type === 'reply' && typeof notif.senderAvatar === 'string' && (
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <img
                            src={notif.senderAvatar}
                            alt={notif.senderName}
                            referrerPolicy="no-referrer"
                            className="h-8 w-8 rounded-full border border-frenchy-border-subtle object-cover"
                          />
                          <div className="flex flex-col">
                            <span className="text-[14px] font-bold text-white hover:underline cursor-pointer">
                              {notif.senderName}
                            </span>
                            <span className="text-xs text-frenchy-muted">{notif.senderHandle} • {notif.time}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {notif.type === 'like_reply' && (
                      <div className="w-8 h-8 rounded-full bg-frenchy-primary/20 flex items-center justify-center text-[10px] font-mono font-bold text-frenchy-primary-dim border border-frenchy-primary/30">
                        {notif.senderAvatar}
                      </div>
                    )}

                    {/* Notice text */}
                    <div className="text-[15px] text-white">
                      {notif.type === 'reply' ? (
                        <span>
                          Replying to <span className="text-frenchy-primary hover:underline font-semibold">@frenchy</span>
                        </span>
                      ) : (
                        notif.text.split(/(Elena Rose)/).map((word, wIdx) => 
                          word === 'Elena Rose' ? <strong key={wIdx} className="font-extrabold text-white">{word}</strong> : word
                        )
                      )}
                    </div>

                    {/* Attachment / Preview of post content */}
                    {notif.previewContent && (
                      <div className={`rounded-lg p-3 ${
                        notif.type === 'reply' 
                          ? 'bg-transparent text-white pl-0 border-l border-frenchy-primary/20' 
                          : 'bg-frenchy-surface border border-frenchy-border-subtle/40 text-frenchy-muted text-sm italic'
                      } leading-relaxed`}>
                        {notif.previewContent}
                      </div>
                    )}

                    {/* Replies metrics and action bars (For reply-type notification) */}
                    {notif.type === 'reply' && notif.commentDetails && (
                      <div className="flex items-center gap-8 text-frenchy-muted mt-2 text-xs font-mono">
                        <button className="flex items-center gap-1.5 hover:text-frenchy-primary">
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>{notif.commentDetails.commentsCount}</span>
                        </button>
                        <button className="flex items-center gap-1.5 hover:text-emerald-400">
                          <Repeat className="w-3.5 h-3.5" />
                          <span>{notif.commentDetails.retweetsCount}</span>
                        </button>
                        <button className="flex items-center gap-1.5 hover:text-rose-500">
                          <Heart className="w-3.5 h-3.5" />
                          <span>{notif.commentDetails.likesCount}</span>
                        </button>
                        <button className="hover:text-white pb-0.5">
                          <Share className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredNotifications.length === 0 && (
          <div className="flex flex-col items-center justify-center p-12 text-center" id="empty-notif-fallback">
            <MessageSquare className="w-12 h-12 text-frenchy-border-subtle mb-4" />
            <h3 className="text-white font-bold text-lg mb-1">No mentions yet</h3>
            <p className="text-frenchy-muted text-sm max-w-xs">
              When other users mention your handle, they will register instantly right here in real-time.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
