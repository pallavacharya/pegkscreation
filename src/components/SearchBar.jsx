import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import './SearchBar.css';

const SearchBar = ({ onSearch, placeholder = "Search for 3D models, creators, or collections..." }) => {
  return (
    <div className="search-container glass">
      <Search className="search-icon" size={20} />
      <input 
        type="text" 
        className="search-input" 
        placeholder={placeholder}
        onChange={(e) => onSearch && onSearch(e.target.value)}
      />
      <button className="search-filter glass">
        <SlidersHorizontal size={18} />
      </button>
    </div>
  );
};

export default SearchBar;
