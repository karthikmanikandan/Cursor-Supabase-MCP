import React, { useState, useMemo } from 'react';
import { SearchBar } from '../components/SearchBar';
import { TrackCard } from '../components/TrackCard';
import { ArtistCard } from '../components/ArtistCard';
import { demoTracks, demoArtists } from '../data/demoData';
import { Search } from 'lucide-react';

interface SearchPageProps {
  toggleLike: (id: string) => void;
  isLiked: (id: string) => boolean;
  getLikeCount: (id: string) => number;
}

export const SearchPage: React.FC<SearchPageProps> = ({ toggleLike, isLiked, getLikeCount }) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    if (!query.trim()) return { tracks: [], artists: [] };
    const q = query.toLowerCase();
    return {
      tracks: demoTracks.filter(t =>
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.album.toLowerCase().includes(q)
      ),
      artists: demoArtists.filter(a => a.name.toLowerCase().includes(q)),
    };
  }, [query]);

  const hasResults = results.tracks.length > 0 || results.artists.length > 0;

  return (
    <div className="animate-fade-in">
      <h1 className="text-white text-2xl font-bold mb-6">Search</h1>
      <SearchBar value={query} onChange={setQuery} />

      {!query && (
        <div className="text-center py-16">
          <Search size={48} className="text-[#b3b3b3] mx-auto mb-4" />
          <p className="text-[#b3b3b3] text-lg">Search for songs, artists, and albums</p>
        </div>
      )}

      {query && !hasResults && (
        <div className="text-center py-16">
          <p className="text-[#b3b3b3] text-lg">No results for "{query}"</p>
          <p className="text-[#535353] text-sm mt-2">Try a different search term</p>
        </div>
      )}

      {hasResults && (
        <div className="mt-6 space-y-6">
          {results.artists.length > 0 && (
            <div>
              <h2 className="text-white font-bold text-xl mb-4">Artists</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {results.artists.map(artist => (
                  <ArtistCard key={artist.id} artist={artist} />
                ))}
              </div>
            </div>
          )}
          {results.tracks.length > 0 && (
            <div>
              <h2 className="text-white font-bold text-xl mb-4">Songs</h2>
              <div className="space-y-1">
                {results.tracks.map((track, idx) => (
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
          )}
        </div>
      )}
    </div>
  );
};
