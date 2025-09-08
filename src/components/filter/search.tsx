import { SearchIcon } from 'lucide-react';
import React from 'react';

interface SearchProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

const Search: React.FC<SearchProps> = ({
  value,
  onChange,
  placeholder = 'Search...',
}) => {
  return (
    <div className="h-12 bg-neutral-50 dark:bg-neutral-950  border border-neutral-800 rounded-2xl">
      <div className="h-full flex flex-row items-center px-4">
        <SearchIcon className="w-6 h-6" />
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full h-full px-4 text-black dark:text-white bg-transparent rounded-2xl focus:outline-none"
        />
      </div>
    </div>
  );
};

export default Search;
