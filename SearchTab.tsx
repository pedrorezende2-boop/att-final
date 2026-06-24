import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, MoreHorizontal, UserPlus, UserCheck, Terminal, Award, HelpCircle } from 'lucide-react';
import { Trend, SuggestedUser } from '../types';

interface SearchTabProps {
  trends: Trend[];
  suggestedUsers: SuggestedUser[];
  onToggleFollow: (id: string) => void;
  onTrendClick: (topic: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function SearchTab({
  trends,
  suggestedUsers,
  onToggleFollow,
  onTrendClick,
  searchQuery,
  onSearchChange,
}: SearchTabProps) {
  const [showMoreTrends, setShowMoreTrends] = useState(false);
  const [showMoreUsers, setShowMoreUsers] = useState(false);

  // Additional mock trends to show when "Show more" is clicked
  const extraTrends: Trend[] = [
    {
      id: 't4',
      category: 'Design • Trending',
      topic: '#FrenchyDesignTokens',
      postsCount: '8.1K Posts'
    },
    {
      id: 't5',
      category: 'Web3 • Trending',
      topic: '#SolidityOptimizations',
      postsCount: '19.4K Posts'
    },
    {
      id: 't6',
      category: 'Art • Trending',
      topic: '#NeonRealism',
      postsCount: '14.2K Posts'
    }
  ];

  const visibleTrends = showMoreTrends ? [...trends, ...extraTrends] : trends;

  // Additional mock users to suggest when "Show more" is clicked
  const extraUsers: SuggestedUser[] = [
    {
      id: 'su3',
      name: 'Sarah Jenkins',
      handle: '@sarahj',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80',
      isVerified: false,
      isFollowing: false,
      bio: 'UI Engineer specializing in crisp SVG renders and high-performance scrolling.'
    },
    {
      id: 'su4',
      name: 'Thomas Daul',
      handle: '@t_daul_ops',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80',
      isVerified: true,
      isFollowing: false,
      bio: 'Server infrastructure architect at Paris Cloud Studio.'
    }
  ];

  const visibleUsers = showMoreUsers ? [...suggestedUsers, ...extraUsers] : suggestedUsers;

  return (
    <div className="w-full flex flex-col pb-24" id="search-tab-container">
      {/* Top Search Bar */}
      <div className="sticky top-0 bg-frenchy-bg/95 backdrop-blur-md p-3.5 border-b border-frenchy-border-subtle z-10 flex gap-2">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-frenchy-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            id="search-input-field"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search frenchy"
            className="w-full bg-frenchy-surface-elevated text-white placeholder-frenchy-muted border border-frenchy-border-subtle focus:border-frenchy-primary font-sans text-sm py-2.5 pl-10 pr-4 rounded-full outline-none transition-colors duration-200 focus:outline-none"
          />
        </div>
      </div>

      <div className="px-4 py-3 space-y-5">
        {/* Live Broadcast Hero Card */}
        <motion.div
          id="live-banner-card"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative rounded-lg overflow-hidden border border-frenchy-border-subtle group cursor-pointer aspect-video md:aspect-[2/1] bg-frenchy-surface-elevated flex flex-col justify-end p-5"
          style={{
            backgroundImage: `linear-gradient(to top, rgba(8, 6, 22, 0.95) 40%, rgba(8, 6, 22, 0.3) 100%), url('https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Live indicator tag */}
          <div className="absolute top-4 left-4 bg-rose-600 text-white font-mono text-[10px] uppercase font-black px-2 py-0.5 rounded flex items-center gap-1.5 leading-none shadow">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
            LIVE NOW
          </div>

          <div className="relative space-y-1.5">
            <h2 className="text-white font-display font-extrabold text-xl md:text-2xl tracking-tight leading-tight group-hover:text-frenchy-primary-dim transition-colors">
              The Future of AI Micro-Architectures
            </h2>
            <p className="text-frenchy-muted text-[13px] font-mono flex items-center gap-1">
              <Terminal className="w-3.5 h-3.5" />
              12,480 architects tuning in live
            </p>
          </div>
        </motion.div>

        {/* Trends Unit wrapper */}
        <div className="border border-frenchy-border-subtle rounded-lg bg-frenchy-surface overflow-hidden" id="trends-unit-card">
          <div className="p-4 border-b border-frenchy-border-subtle flex items-center justify-between">
            <h3 className="text-white font-display font-extrabold text-lg tracking-tight">
              Trends for you
            </h3>
            <button className="text-frenchy-muted hover:text-white p-1 rounded-full hover:bg-frenchy-surface-elevated">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>

          <div className="divide-y divide-frenchy-border-subtle">
            <AnimatePresence initial={false}>
              {visibleTrends.map((trend) => (
                <motion.div
                  key={trend.id}
                  id={`trend-item-${trend.id}`}
                  onClick={() => onTrendClick(trend.topic)}
                  className="p-4 hover:bg-frenchy-surface-elevated/70 transition-colors cursor-pointer flex justify-between items-start"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs text-frenchy-muted font-medium">{trend.category}</span>
                    <span className="text-[15px] text-white font-bold hover:underline">{trend.topic}</span>
                    <span className="text-[13px] text-frenchy-muted font-mono">{trend.postsCount}</span>
                  </div>
                  <button 
                    onClick={(e) => e.stopPropagation()} 
                    className="text-frenchy-muted hover:text-white p-1 rounded-full"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <button
            id="trends-show-more-btn"
            onClick={() => setShowMoreTrends(!showMoreTrends)}
            className="w-full text-left p-4 text-frenchy-muted hover:bg-frenchy-surface-elevated/40 text-sm font-semibold hover:text-frenchy-primary-dim transition-colors"
          >
            {showMoreTrends ? 'Show less' : 'Show more'}
          </button>
        </div>

        {/* Who to Follow Unit wrapper */}
        <div className="border border-frenchy-border-subtle rounded-lg bg-frenchy-surface overflow-hidden" id="who-to-follow-card">
          <div className="p-4 border-b border-frenchy-border-subtle">
            <h3 className="text-white font-display font-extrabold text-lg tracking-tight">
              Who to follow
            </h3>
          </div>

          <div className="divide-y divide-frenchy-border-subtle">
            <AnimatePresence initial={false}>
              {visibleUsers.map((user) => (
                <motion.div
                  key={user.id}
                  id={`suggested-user-${user.id}`}
                  className="p-4 hover:bg-frenchy-surface-elevated/40 transition-colors flex gap-3 items-center justify-between"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex gap-2.5 items-center min-w-0 flex-1">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-frenchy-border-subtle"
                    />
                    <div className="min-w-0 flex-1 flex flex-col gap-0.5">
                      <div className="flex items-center gap-1">
                        <span className="text-[14px] font-bold text-white hover:underline truncate">
                          {user.name}
                        </span>
                        {user.isVerified && (
                          <Award className="w-[14px] h-[14px] text-frenchy-primary flex-shrink-0" fill="currentColor" />
                        )}
                      </div>
                      <span className="text-xs text-frenchy-muted truncate">{user.handle}</span>
                      <p className="text-xs text-frenchy-muted truncate mt-0.5 pr-2">{user.bio}</p>
                    </div>
                  </div>

                  <button
                    id={`follow-btn-${user.id}`}
                    onClick={() => onToggleFollow(user.id)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm ${
                      user.isFollowing
                        ? 'bg-frenchy-surface-elevated text-emerald-400 border border-emerald-400/30 font-semibold'
                        : 'bg-white hover:bg-frenchy-primary-dim text-black font-semibold'
                    } cursor-pointer focus:outline-none`}
                  >
                    {user.isFollowing ? 'Following' : 'Follow'}
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <button
            id="users-show-more-btn"
            onClick={() => setShowMoreUsers(!showMoreUsers)}
            className="w-full text-left p-4 text-frenchy-muted hover:bg-frenchy-surface-elevated/40 text-sm font-semibold hover:text-frenchy-primary-dim transition-colors"
          >
            {showMoreUsers ? 'Show less' : 'Show more'}
          </button>
        </div>
      </div>
    </div>
  );
}
