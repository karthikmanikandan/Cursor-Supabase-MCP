import React from 'react';
import { ArtistCard } from '../components/ArtistCard';
import { demoArtists } from '../data/demoData';
import { Users } from 'lucide-react';

export const ArtistsPage: React.FC = () => {
  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-2 mb-6">
        <Users size={24} className="text-green-500" />
        <h1 className="text-white text-2xl font-bold">Artists</h1>
      </div>
      <p className="text-[#b3b3b3] mb-6">Discover and explore your favorite artists</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {demoArtists.map(artist => (
          <ArtistCard key={artist.id} artist={artist} />
        ))}
      </div>
    </div>
  );
};
