const QueryInfo = ({ query, time = "21:50", confidence = "High Confidence" }) => {
  return (
    <div
      className="d-flex justify-content-between align-items-center p-3 mb-3 rounded shadow-sm"
      style={{
        backgroundColor: "#ffffff",
        borderRadius: "12px",
        borderLeft: "4px solid var(--gaast-primary)",
      }}
    >
      {/* Left: Query text */}
      <div>
        <span className="fw-semibold">
          <span className="text-primary">•</span> Search Query
        </span>
        <div className="fst-italic text-muted">"{query}"</div>
      </div>

      {/* Right: Time + Confidence */}
      <div className="text-end">
        <div className="text-muted small">{time}</div>
        <span className="confidence-badge">{confidence}</span>
      </div>
    </div>
  );
};

export default QueryInfo;
