import SourceCard from "./SourceCard";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faGlobe } from '@fortawesome/free-solid-svg-icons';
const SourcesPanel = ({ sources }) => {
  return (
    <div
      className="p-3 rounded shadow-sm"
      style={{ backgroundColor: "#ffffff", maxHeight: "400px", overflowY: "auto" }}
    >
      <h6 className="fw-bold mb-3">
                    <FontAwesomeIcon icon={faGlobe} color="#3A5DFF" size="md" className="me-2"/>

         Sources</h6>
      {sources.map((src, idx) => (
        <SourceCard
          key={idx}
          title={src.title}
          snippet={src.snippet}
          url={src.url}
        />
      ))}
    </div>
  );
};

export default SourcesPanel;
