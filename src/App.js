// src/App.js
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";
import SearchBar from "./components/SearchBar";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

// Fonts (if you installed them)
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/600.css";
import "@fontsource/poppins/500.css";

import "./App.css";

import QueryInfo from "./components/QueryInfo";
import AIAnswer from "./components/AIAnswer";
import SourcesPanel from "./components/SourcesPanel";

function App() {
  const test =
    `Retaining skilled personnel in the aviation industry is crucial for maintaining...
**1. Competitive Compensation and Benefits**
Offering attractive salary packages...`;

  // Your sample sources (note: using `link` to match our components)
  const testSources = [
    {
      id: "s1",
      title: "US offers incentives to boost air traffic hiring, retention",
      snippet:
        "In response to a significant shortage of air traffic controllers...",
      link: "https://example.com/1",
      source: "Web",
    },
    {
      id: "s2",
      title: "Employee Retention – British Columbia Aviation Council",
      snippet:
        "Companies can increase retention through upskilling programs...",
      link: "https://example.com/2",
      source: "GAAST",
    },
  ];

  const handleSearch = (query) => {
    console.log("Searching for:", query);
    // TODO: call your API and set state with real answer + sources
  };

  return (
    <Container className="py-5">
      {/* Header */}
      <div>
        <h2 className="mb-4 text-center d-flex justify-content-center align-items-center gap-2">
          <span
            style={{
              backgroundColor: "var(--gaast-primary)", // brand color
              padding: "10px",
              borderRadius: "10px",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "38px",
              height: "38px",
              boxShadow: "0 2px 6px rgba(0, 0, 0, 0.1)",
            }}
          >
            <FontAwesomeIcon icon={faSearch} color="white" size="xs" />
          </span>
          <span className="fw-bold" style={{ color: "var(--gaast-primary)" }}>
            GAAST AI Search
          </span>
        </h2>
        <p className="text-muted text-center">
          Get comprehensive answers with AI-powered search
        </p>
      </div>

      {/* Search */}
      <SearchBar onSearch={handleSearch} />

      {/* Results */}
      <div className="mt-4">
        <Row className="two-column">
          <Col md={8}>
            <QueryInfo query="How can airlines improve retention?" />
            {/* 🔗 Pass sources into AIAnswer */}
            <AIAnswer answer={test} sources={testSources} />
          </Col>
          <Col md={4} className="right-column">
            <SourcesPanel sources={testSources} />
          </Col>
        </Row>
      </div>
    </Container>
  );
}

export default App;
