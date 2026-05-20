import React, { useState } from 'react';
import { TrendingUp, Flame, Star } from 'lucide-react';
import { TrackCard } from '../components/TrackCard';
import { StatusBanner } from '../components/StatusBanner';
import { demoTracks, genres } from '../data/demoData';

interface HomePageProps {
  toggleLike: (id: string) => void;
  isLiked: (id: string) => boolean;
  getLikeCount: (id: string) => number;
}

export const HomePage: React.FC<HomePageProps> = ({ toggleLike, isLiked, getLikeCount }) => {
  const [selectedGenre, setSelectedGenre] = useState('All');

  const filteredTracks = selectedGenre === 'All'
    ? demoTracks
    : demoTracks.filter(t => t.genre === selectedGenre);

  const trendingTracks = [...demoTracks].sort((a, b) => (b.popularity || 0) - (a.popularity || 0)).slice(0, 5);

  return (
    <div className="animate-fade-in">
      <StatusBanner />
      
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-green-900 via-[#181818] to-[#121212] rounded-2xl p-8 mb-8 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 right-4 w-32 h-32 bg-green-500 rounded-full blur-3xl" />
          <div className="absolute bottom-4 left-4 w-24 h-24 bg-blue-500 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Flame size={20} className="text-green-400 animate-pulse-slow" />
            <span className="text-green-400 text-sm font-medium uppercase tracking-wider">Trending Now</span>
          </div>
          <h1 className="text-white text-3xl md:text-4xl font-bold mb-2">Discover NextSound</h1>
          <p className="text-[#b3b3b3] text-base">Find your next favorite track. Like and save what you love.</p>
        </div>
      </div>

      {/* Genre Filter */}
      <div className="mb-6">
        <h2 className="text-white font-bold text-xl mb-3">Browse by Genre</h2>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedGenre === genre
                  ? 'bg-white text-black'
                  : 'bg-[#282828] text-white hover:bg-[#3e3e3e]'
              }`}
            >
              {genre}
            </button>
          ))}
        </div>
      </div>

      {/* Trending section */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={20} className="text-green-500" />
          <h2 className="text-white font-bold text-xl">Trending Tracks</h2>
        </div>
        <div className="space-y-1">
          {trendingTracks.map((track, idx) => (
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
      </div>

      {/* All tracks */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Star size={20} className="text-green-500" />
          <h2 className="text-white font-bold text-xl">
            {selectedGenre === 'All' ? 'All Tracks' : `${selectedGenre} Tracks`}
          </h2>
        </div>
        <div className="space-y-1">
          {filteredTracks.map((track, idx) => (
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
        {filteredTracks.length === 0 && (
          <p className="text-[#b3b3b3] text-center py-8">No tracks in this genre yet.</p>
        )}
      </div>
    </div>
  );
};
