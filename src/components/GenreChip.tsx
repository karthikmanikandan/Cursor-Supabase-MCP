import React from 'react';

interface GenreChipProps {
  genre: string;
  isSelected: boolean;
  onClick: () => void;
}

export const GenreChip: React.FC<GenreChipProps> = ({ genre, isSelected, onClick }) => (
  <button
    onClick={onClick}
    className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
      isSelected
        ? 'bg-white text-black'
        : 'bg-[#282828] text-white hover:bg-[#3e3e3e]'
    }`}
  >
    {genre}
  </button>
);
