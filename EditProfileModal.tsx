import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Save, AlertCircle } from 'lucide-react';
import { UserProfile } from '../types';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onSaveProfile: (updated: Partial<UserProfile>) => void;
}

export default function EditProfileModal({
  isOpen,
  onClose,
  userProfile,
  onSaveProfile,
}: EditProfileModalProps) {
  const [name, setName] = useState(userProfile.name);
  const [handle, setHandle] = useState(userProfile.handle);
  const [bio, setBio] = useState(userProfile.bio);
  const [location, setLocation] = useState(userProfile.location);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !handle.trim()) return;
    
    // Ensure handle starts with @
    let formattedHandle = handle.trim();
    if (!formattedHandle.startsWith('@')) {
      formattedHandle = '@' + formattedHandle;
    }

    onSaveProfile({
      name: name.trim(),
      handle: formattedHandle,
      bio: bio.trim(),
      location: location.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" id="edit-profile-overlay">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        id="edit-profile-container"
        className="bg-frenchy-surface border border-frenchy-border-subtle w-full max-w-md rounded-xl overflow-hidden shadow-2xl flex flex-col"
      >
        {/* Modal Top Header */}
        <div className="flex items-center justify-between px-4 py-3.5 border-b border-frenchy-border-subtle">
          <h2 className="text-white font-display font-extrabold text-lg tracking-tight">
            Edit Profile
          </h2>
          <button
            onClick={onClose}
            className="text-frenchy-muted hover:text-white p-1.5 hover:bg-frenchy-surface-elevated rounded-full transition-colors cursor-pointer"
            id="close-edit-profile-btn"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Input fields */}
        <form onSubmit={handleSave} className="p-5 flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono font-bold text-frenchy-primary-dim uppercase tracking-wider">
              Display Name
            </label>
            <input
              type="text"
              id="edit-profile-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-frenchy-surface-elevated text-white border border-frenchy-border-subtle rounded px-3.5 py-2 text-sm focus:border-frenchy-primary outline-none transition-colors"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono font-bold text-frenchy-primary-dim uppercase tracking-wider">
              Handle Tag
            </label>
            <input
              type="text"
              id="edit-profile-handle"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              className="bg-frenchy-surface-elevated text-white border border-frenchy-border-subtle rounded px-3.5 py-2 text-sm focus:border-frenchy-primary outline-none transition-colors"
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono font-bold text-frenchy-primary-dim uppercase tracking-wider">
              Bio Summary
            </label>
            <textarea
              id="edit-profile-bio"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="bg-frenchy-surface-elevated text-white border border-frenchy-border-subtle rounded px-3.5 py-2 text-sm focus:border-frenchy-primary outline-none resize-none transition-colors"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-mono font-bold text-frenchy-primary-dim uppercase tracking-wider">
              Location
            </label>
            <input
              type="text"
              id="edit-profile-location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="bg-frenchy-surface-elevated text-white border border-frenchy-border-subtle rounded px-3.5 py-2 text-sm focus:border-frenchy-primary outline-none transition-colors"
            />
          </div>

          <div className="flex gap-2 items-center text-[11px] text-frenchy-muted p-3 bg-frenchy-surface-container/40 rounded border border-frenchy-border-subtle/50 mt-1">
            <AlertCircle className="w-4 h-4 text-frenchy-primary flex-shrink-0" />
            <span>Updates will register instantly across your profile layout cards in real-time.</span>
          </div>

          {/* Form Actions Footer */}
          <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-frenchy-border-subtle/50">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-frenchy-muted hover:text-white hover:bg-frenchy-surface-elevated rounded-full transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              id="save-profile-btn"
              className="px-5 py-2 text-xs font-bold bg-frenchy-primary text-white hover:bg-frenchy-primary-hover rounded-full flex items-center gap-1.5 shadow-md hover:scale-[1.01] transition-all cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              Save Changes
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
