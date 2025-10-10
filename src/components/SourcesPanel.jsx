// src/components/SourcesPanel.jsx
import React from "react";
import SourceCard from "./SourceCard";

const SourcesPanel = ({ sources = [] }) => {
  // Graceful empty state
  if (!sources || sources.length === 0) {
    return (
      <aside
        className="p-3 shadow-sm"
        style={{ background: "#fff", borderRadius: "12px" }}
      >
        <h6 className="mb-2 fw-bold" style={{ color: "var(--gaast-primary)" }}>
          Sources
        </h6>
        <div className="text-muted">No sources for this answer yet.</div>
      </aside>
    );
  }

  return (
    <aside
      className="p-3 shadow-sm"
      style={{ background: "#fff", borderRadius: "12px" }}
    >
      <h6 className="mb-3 fw-bold d-flex align-items-center" style={{ color: "var(--gaast-primary)" }}>
        <span className="me-2" aria-hidden>🌐</span>
        Sources
      </h6>

      <div className="sources-scroll">
        {sources.map((s, i) => (
          <SourceCard
            key={s.id || i}
            title={s.title}
            snippet={s.snippet}
            url={s.link}
            source={s.source || "Web"}  // e.g., "GAAST" or "Web"
          />
        ))}
      </div>
    </aside>
  );
};

export default SourcesPanel;
