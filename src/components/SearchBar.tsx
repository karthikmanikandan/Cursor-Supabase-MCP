import React, { useRef } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search for songs, artists, albums...',
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="relative flex items-center">
      <Search size={18} className="absolute left-3 text-[#b3b3b3]" />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-[#242424] text-white pl-10 pr-10 py-3 rounded-full text-sm outline-none border-2 border-transparent focus:border-white transition-all duration-200 placeholder:text-[#b3b3b3]"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute right-3 text-[#b3b3b3] hover:text-white transition-colors"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
};
