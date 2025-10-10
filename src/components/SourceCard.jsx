// src/components/SourceCard.jsx
import React from "react";

const SourceCard = ({ title, snippet, url, source = "Web" }) => {
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="text-decoration-none"
      style={{ color: "inherit" }}
    >
      <div
        className="p-3 mb-3 shadow-sm"
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          border: "1px solid #ececec",
        }}
      >
        {/* Title + source badge */}
        <div className="d-flex align-items-start justify-content-between mb-2">
          <h6 className="m-0 fw-semibold" style={{ color: "var(--gaast-primary)" }}>
            {title}
          </h6>
          <span className={`source-badge ${source.toLowerCase()}`}>
            {source}
          </span>
        </div>

        {/* Snippet */}
        <p className="m-0 text-muted" style={{ lineHeight: 1.5 }}>
          {snippet}
        </p>

        {/* Link */}
        <div className="mt-2 small">
          <span className="source-link">View Source ↗</span>
        </div>
      </div>
    </a>
  );
};

export default SourceCard;
