import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";
import SearchBar from "./components/SearchBar";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import './App.css';


function App() {

  const handleSearch = (query) => {
    console.log("Searching for:", query);
  };

  return (
    <Container className="py-5">
      <div>
        <h2 className="mb-4 text-center d-flex justify-content-center align-items-center gap-2">
          <span
            style={{
              backgroundColor: '#3A5DFF',
              padding: '10px',
              borderRadius: '10px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)'
            }}
          >
            <FontAwesomeIcon icon={faSearch} color="white" size="xs" />
          </span>
          <span className="fw-bold">GAAST AI Search</span>
        </h2>
          <p className="text-muted text-center">Get comprehensive answers with AI-powered search</p>

        
      </div>
      <SearchBar onSearch={handleSearch} />
    </Container>
  );
}

export default App;
