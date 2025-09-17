import React, { useState } from "react";
import "./CodeViewer.css";

interface CodeViewerProps {
  code: string;
  title?: string;
}

const CodeViewer: React.FC<CodeViewerProps> = ({
  code,
  title = "JavaScript Code",
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`code-viewer ${isExpanded ? "expanded" : ""}`}>
      <div className="code-viewer-header">
        <h3>{title}</h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="expand-btn"
        >
          {isExpanded ? "▼" : "▶"}
        </button>
      </div>
      {isExpanded && (
        <pre className="code-display">
          <code>{code || "// No code generated yet"}</code>
        </pre>
      )}
    </div>
  );
};

export default CodeViewer;
