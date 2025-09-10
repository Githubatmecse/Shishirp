import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faWandMagicSparkles } from '@fortawesome/free-solid-svg-icons';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <div
      className="d-flex align-items-center shadow-sm"
      style={{
        background: '#ffffff',
        borderRadius: '12px',
        padding: '10px 18px',
        maxWidth: '700px',
        margin: '0 auto',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
      }}
    >
      <FontAwesomeIcon icon={faSearch} size="md" className="text-muted me-3" />

      <input
        type="text"
        className="form-control border-0 shadow-none"
        placeholder="how to retain manpower in aviation industry?"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          fontSize: '1rem',
        }}
      />

      <button
        className="btn"
        onClick={handleSearch}
        style={{
          backgroundColor: '#3A5DFF',
          color: 'white',
          padding: '10px 20px',
          borderRadius: '12px',
          marginLeft: '12px',
          boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontWeight: 500,
        }}
      >
        <FontAwesomeIcon icon={faWandMagicSparkles} />
        Search
      </button>
    </div>
  );
};

export default SearchBar;
