import React from "react";
import "./ControlPanel.css";

interface ControlPanelProps {
  onRun: () => void;
  onClear: () => void;
  onShowCode: () => void;
  isCodeVisible: boolean;
  workspaceName?: string;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  onRun,
  onClear,
  onShowCode,
  isCodeVisible,
  workspaceName = "Workspace",
}) => {
  return (
    <div className="control-panel">
      <div className="workspace-info">
        <h2>{workspaceName}</h2>
      </div>
      <div className="control-buttons">
        <button onClick={onRun} className="btn btn-primary">
          ▶ Run Code
        </button>
        <button onClick={onClear} className="btn btn-secondary">
          Clear Output
        </button>
        <button onClick={onShowCode} className="btn btn-info">
          {isCodeVisible ? "Hide" : "Show"} Code
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
