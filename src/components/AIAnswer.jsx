import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLightbulb } from "@fortawesome/free-solid-svg-icons";

const AIAnswer = ({ answer }) => {
  return (
    <div
      className="p-4 mb-4 shadow-sm"
      style={{
        backgroundColor: "#ffffff",
        borderRadius: "12px",
        borderLeft: "4px solid var(--gaast-highlight)", // carrot accent
      }}
    >
      <div
        className="d-flex align-items-center mb-3"
        style={{ color: "var(--gaast-primary)" }}
      >
        <FontAwesomeIcon
          icon={faLightbulb}
          className="me-2"
          style={{ color: "var(--gaast-highlight)" }}
        />
        <h5 className="m-0 fw-bold">AI Answer</h5>
      </div>

      <p
        className="text-muted"
        style={{
          fontSize: "16px",
          lineHeight: "1.6",
          margin: 0,
        }}
      >
        {answer}
      </p>
    </div>
  );
};

export default AIAnswer;
