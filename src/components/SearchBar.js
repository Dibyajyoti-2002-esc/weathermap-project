import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  return (
    <section className="search-section">
      <form className="search-form" onSubmit={handleSubmit}>
        <div style={{ position: 'relative', flex: 1, minWidth: '300px' }}>
          <MapPin 
            size={20} 
            style={{ 
              position: 'absolute', 
              left: '1rem', 
              top: '50%', 
              transform: 'translateY(-50%)',
              color: '#999'
            }} 
          />
          <input
            type="text"
            className="search-input"
            placeholder="Enter city name or coordinates (e.g., London, New York, 40.7128,-74.0060)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            style={{ paddingLeft: '3rem' }}
          />
        </div>
        <button type="submit" className="search-button">
          <Search size={20} />
          Search
        </button>
      </form>
    </section>
  );
};

export default SearchBar;
