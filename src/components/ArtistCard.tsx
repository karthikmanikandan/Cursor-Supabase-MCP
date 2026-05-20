import React, { useState } from 'react';
import { Users } from 'lucide-react';
import type { Artist } from '../types';

interface ArtistCardProps {
  artist: Artist;
}

function formatNumber(n?: number): string {
  if (!n) return '0';
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return n.toString();
}

export const ArtistCard: React.FC<ArtistCardProps> = ({ artist }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`group p-4 rounded-lg cursor-pointer transition-all duration-300 animate-slide-up ${
        isHovered ? 'bg-[#282828] transform scale-[1.02]' : 'bg-[#181818] hover:bg-[#282828]'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative mb-4">
        <img
          src={artist.imageUrl}
          alt={artist.name}
          className="w-full aspect-square rounded-full object-cover shadow-lg"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://via.placeholder.com/200x200/282828/b3b3b3?text=${encodeURIComponent(artist.name[0])}`;
          }}
        />
        {isHovered && (
          <div className="absolute inset-0 bg-black/20 rounded-full flex items-center justify-center">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg transform translate-y-1 opacity-0 group-hover:opacity-100 transition-all">
              <Users size={20} className="text-black" />
            </div>
          </div>
        )}
      </div>
      <h3 className="text-white font-bold text-base truncate">{artist.name}</h3>
      <p className="text-[#b3b3b3] text-sm mt-1">Artist</p>
      <div className="flex flex-wrap gap-1 mt-2">
        {artist.genres.slice(0, 2).map((genre) => (
          <span
            key={genre}
            className="text-xs bg-[#282828] text-[#b3b3b3] px-2 py-0.5 rounded-full"
          >
            {genre}
          </span>
        ))}
      </div>
      {artist.monthlyListeners && (
        <p className="text-[#b3b3b3] text-xs mt-2">
          {formatNumber(artist.monthlyListeners)} monthly listeners
        </p>
      )}
    </div>
  );
};
