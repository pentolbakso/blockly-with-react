import React from "react";
import "./BlocklyWorkspace.css";

interface BlocklyWorkspaceProps {
  blocklyRef: React.RefObject<HTMLDivElement | null>;
  isLoading?: boolean;
}

const BlocklyWorkspace: React.FC<BlocklyWorkspaceProps> = ({
  blocklyRef,
  isLoading = false,
}) => {
  return (
    <div className="blockly-workspace-container">
      {isLoading && (
        <div className="loading-overlay">
          <div className="loading-spinner">Loading workspace...</div>
        </div>
      )}
      <div ref={blocklyRef} className="blockly-div" />
    </div>
  );
};

export default BlocklyWorkspace;
