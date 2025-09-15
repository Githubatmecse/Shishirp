import { Card } from "react-bootstrap";

const SourceCard = ({ title, snippet, url }) => (
  <Card className="mb-3 shadow-sm">
    <Card.Body>
      <Card.Title>{title}</Card.Title>
      <Card.Text>{snippet}</Card.Text>
      <a href={url} target="_blank" rel="noopener noreferrer">
        View Source ↗
      </a>
    </Card.Body>
  </Card>
);

export default SourceCard;
