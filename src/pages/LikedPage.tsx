import React from 'react';
import { Heart } from 'lucide-react';
import { TrackCard } from '../components/TrackCard';
import { demoTracks } from '../data/demoData';

interface LikedPageProps {
  likedTrackIds: string[];
  toggleLike: (id: string) => void;
  isLiked: (id: string) => boolean;
  getLikeCount: (id: string) => number;
}

export const LikedPage: React.FC<LikedPageProps> = ({
  likedTrackIds,
  toggleLike,
  isLiked,
  getLikeCount,
}) => {
  const likedTracks = demoTracks.filter(t => likedTrackIds.includes(t.id));

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-2">
        <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-400 rounded-lg flex items-center justify-center">
          <Heart size={24} className="text-white" fill="white" />
        </div>
        <div>
          <p className="text-[#b3b3b3] text-xs uppercase tracking-wider">Playlist</p>
          <h1 className="text-white text-2xl font-bold">Liked Songs</h1>
        </div>
      </div>
      <p className="text-[#b3b3b3] text-sm mb-6">{likedTracks.length} songs</p>

      {likedTracks.length === 0 ? (
        <div className="text-center py-16">
          <Heart size={48} className="text-[#b3b3b3] mx-auto mb-4" />
          <h2 className="text-white text-xl font-bold mb-2">Songs you like will appear here</h2>
          <p className="text-[#b3b3b3] text-sm">Save songs by tapping the heart icon.</p>
        </div>
      ) : (
        <div className="space-y-1">
          {likedTracks.map((track, idx) => (
            <TrackCard
              key={track.id}
              track={track}
              isLiked={isLiked(track.id)}
              likeCount={getLikeCount(track.id)}
              onToggleLike={toggleLike}
              index={idx}
            />
          ))}
        </div>
      )}
    </div>
  );
};
