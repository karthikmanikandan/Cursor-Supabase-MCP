import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './pages/HomePage';
import { SearchPage } from './pages/SearchPage';
import { ArtistsPage } from './pages/ArtistsPage';
import { LikedPage } from './pages/LikedPage';
import { useLikes } from './hooks/useLikes';
import type { AppState } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState<AppState['currentPage']>('home');
  const { toggleLike, isLiked, getLikeCount, likedTrackIds } = useLikes();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage toggleLike={toggleLike} isLiked={isLiked} getLikeCount={getLikeCount} />;
      case 'search':
        return <SearchPage toggleLike={toggleLike} isLiked={isLiked} getLikeCount={getLikeCount} />;
      case 'artists':
        return <ArtistsPage />;
      case 'liked':
        return (
          <LikedPage
            likedTrackIds={likedTrackIds}
            toggleLike={toggleLike}
            isLiked={isLiked}
            getLikeCount={getLikeCount}
          />
        );
      default:
        return <HomePage toggleLike={toggleLike} isLiked={isLiked} getLikeCount={getLikeCount} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#121212]">
      <Navigation
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        likedCount={likedTrackIds.length}
      />

      {/* Main content */}
      <main className="md:ml-60 pb-24 md:pb-8">
        <div className="max-w-5xl mx-auto p-6 pt-6">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;
