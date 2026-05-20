import React from 'react';
import { Home, Search, Users, Heart, Music2 } from 'lucide-react';
import type { AppState } from '../types';

interface NavigationProps {
  currentPage: AppState['currentPage'];
  onNavigate: (page: AppState['currentPage']) => void;
  likedCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({ currentPage, onNavigate, likedCount }) => {
  const navItems = [
    { id: 'home' as const, label: 'Home', icon: Home },
    { id: 'search' as const, label: 'Search', icon: Search },
    { id: 'artists' as const, label: 'Artists', icon: Users },
    { id: 'liked' as const, label: 'Liked', icon: Heart, badge: likedCount },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <nav className="hidden md:flex flex-col w-60 bg-black min-h-screen p-6 fixed left-0 top-0 z-10">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <Music2 size={16} className="text-black" />
          </div>
          <span className="text-white font-bold text-xl">NextSound</span>
        </div>
        <div className="space-y-1">
          {navItems.map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                currentPage === id
                  ? 'bg-[#282828] text-white'
                  : 'text-[#b3b3b3] hover:text-white hover:bg-[#282828]'
              }`}
            >
              <Icon size={20} />
              <span>{label}</span>
              {badge !== undefined && badge > 0 && (
                <span className="ml-auto bg-green-500 text-black text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                  {badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-black border-t border-[#282828] z-10 px-4 py-2">
        <div className="flex justify-around">
          {navItems.map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`flex flex-col items-center gap-1 px-3 py-1 rounded-lg transition-all duration-200 relative ${
                currentPage === id ? 'text-green-500' : 'text-[#b3b3b3]'
              }`}
            >
              <div className="relative">
                <Icon size={22} />
                {badge !== undefined && badge > 0 && (
                  <span className="absolute -top-1 -right-1 bg-green-500 text-black text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {badge > 9 ? '9+' : badge}
                  </span>
                )}
              </div>
              <span className="text-xs">{label}</span>
            </button>
          ))}
        </div>
      </nav>
    </>
  );
};
