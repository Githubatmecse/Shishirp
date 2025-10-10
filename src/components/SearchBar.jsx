// src/components/SearchBar.jsx
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSearch = () => {
    if (query.trim()) onSearch(query);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center shadow-sm"
      style={{
        background: "#ffffff",
        borderRadius: "12px",
        padding: "10px 18px",
        maxWidth: "700px",
        margin: "0 auto 30px auto",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        gap: "10px",
      }}
    >
      <FontAwesomeIcon
        icon={faSearch}
        color="var(--gaast-primary)"
        size="lg"
        style={{ marginRight: "4px" }}
      />

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask a question… e.g., How can airlines improve retention?"
        className="form-control border-0"
        style={{
          flex: 1,
          fontSize: "16px",
          color: "var(--gaast-text)",
          backgroundColor: "transparent",
          outline: "none",
          boxShadow: "none",
        }}
      />

      <button
        onClick={handleSearch}
        className="btn btn-primary fw-semibold"
        style={{
          backgroundColor: "var(--gaast-primary)",
          border: "none",
          borderRadius: "10px",
          padding: "8px 20px",
          fontSize: "15px",
          transition: "all 0.2s ease-in-out",
        }}
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
