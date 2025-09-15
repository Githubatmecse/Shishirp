import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLightbulb } from '@fortawesome/free-solid-svg-icons';

const AIAnswer = ({ answer }) => {
  return (
    <div className="p-4 rounded shadow-sm mb-4" style={{ backgroundColor: '#ffffff' }}>
      <h5 className="mb-3 fw-bold">
        <FontAwesomeIcon icon={faLightbulb} className="me-2 text-warning" />
        AI Answer
      </h5>
      <div className="text-muted" style={{ lineHeight: '1.6' }}>
        {answer}
      </div>
    </div>
  );
};

export default AIAnswer;
