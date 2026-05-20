import React, { useState } from 'react';
import { Heart, Play, Clock } from 'lucide-react';
import type { Track } from '../types';

interface TrackCardProps {
  track: Track;
  isLiked: boolean;
  likeCount: number;
  onToggleLike: (trackId: string) => void;
  index?: number;
}

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function formatCount(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return n.toString();
}

export const TrackCard: React.FC<TrackCardProps> = ({
  track,
  isLiked,
  likeCount,
  onToggleLike,
  index,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLikeAnimating, setIsLikeAnimating] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLikeAnimating(true);
    onToggleLike(track.id);
    setTimeout(() => setIsLikeAnimating(false), 300);
  };

  return (
    <div
      className={`group flex items-center gap-4 p-3 rounded-lg cursor-pointer transition-all duration-200 ${
        isHovered ? 'bg-[#282828]' : 'hover:bg-[#282828]'
      } animate-fade-in`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Index or Play button */}
      <div className="w-8 text-center flex-shrink-0">
        {isHovered ? (
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <Play size={14} fill="black" className="text-black ml-0.5" />
          </div>
        ) : (
          <span className="text-[#b3b3b3] text-sm">{index !== undefined ? index + 1 : ''}</span>
        )}
      </div>

      {/* Album Art */}
      <div className="relative flex-shrink-0">
        <img
          src={track.coverUrl}
          alt={`${track.album} cover`}
          className="w-12 h-12 rounded object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://via.placeholder.com/48x48/282828/b3b3b3?text=${encodeURIComponent(track.title[0])}`;
          }}
        />
        {isHovered && (
          <div className="absolute inset-0 bg-black/40 rounded flex items-center justify-center">
            <Play size={14} fill="white" className="text-white" />
          </div>
        )}
      </div>

      {/* Track Info */}
      <div className="flex-1 min-w-0">
        <p className="text-white text-sm font-medium truncate">{track.title}</p>
        <p className="text-[#b3b3b3] text-xs truncate">{track.artist}</p>
      </div>

      {/* Album - hidden on small screens */}
      <div className="hidden sm:block flex-1 min-w-0">
        <p className="text-[#b3b3b3] text-sm truncate">{track.album}</p>
      </div>

      {/* Like button + count */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {likeCount > 0 && (
          <span className="text-[#b3b3b3] text-xs hidden sm:block">{formatCount(likeCount)}</span>
        )}
        <button
          onClick={handleLike}
          className={`transition-all duration-200 ${
            isLikeAnimating ? 'scale-125' : 'scale-100'
          } ${isLiked ? 'text-green-500' : 'text-[#b3b3b3] hover:text-white'}`}
          aria-label={isLiked ? 'Unlike' : 'Like'}
        >
          <Heart
            size={18}
            fill={isLiked ? 'currentColor' : 'none'}
            className={isLiked ? 'text-green-500' : ''}
          />
        </button>
      </div>

      {/* Duration */}
      <div className="flex items-center gap-1 text-[#b3b3b3] text-sm flex-shrink-0 w-12 text-right">
        <Clock size={12} className="hidden sm:block" />
        <span>{formatDuration(track.duration)}</span>
      </div>
    </div>
  );
};
