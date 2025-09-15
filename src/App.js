import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";
import SearchBar from "./components/SearchBar";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import './App.css';
import QueryInfo from './components/QueryInfo';
import AIAnswer from './components/AIAnswer';
import SourcesPanel from './components/SourcesPanel';

function App() {
  const test = `
Retaining skilled personnel in the aviation industry is crucial for maintaining...
**1. Competitive Compensation and Benefits**
Offering attractive salary packages...`;

  const testSources = [
    {
      title: 'US offers incentives to boost air traffic hiring, retention',
      snippet: 'In response to a significant shortage of air traffic controllers...',
      url: ''
    },
    {
      title: 'Employee Retention – British Columbia Aviation Council',
      snippet: 'Companies can increase retention through upskilling programs...',
      url: ''
    }
  ];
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
        <p className="text-muted text-center">Get comprehensive answers with AI powered search</p>


      </div>
      <SearchBar onSearch={handleSearch} />
      <div className="mt-4">
      <Row>
        <Col md={8}>
              <QueryInfo query="" />

          <AIAnswer answer={test} />
        </Col>
        <Col md={4}>
          <SourcesPanel sources={testSources} />
        </Col>
      </Row>
      </div>
    </Container>
  );
}

export default App;
