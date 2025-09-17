import React, { useRef, useEffect } from "react";
import "./ConsoleOutput.css";

export type ConsoleMessage = {
  id: string;
  text: string;
  type: "log" | "error" | "warn" | "info";
  timestamp: Date;
};

interface ConsoleOutputProps {
  messages: ConsoleMessage[];
  onClear?: () => void;
}

const ConsoleOutput: React.FC<ConsoleOutputProps> = ({ messages, onClear }) => {
  const consoleEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    consoleEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="console-output">
      <div className="console-header">
        <h3>Console Output</h3>
        {onClear && (
          <button onClick={onClear} className="clear-btn">
            Clear
          </button>
        )}
      </div>
      <div className="console-content">
        {messages.length === 0 ? (
          <div className="console-empty">No output yet...</div>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className={`console-message console-${msg.type}`}>
              <span className="console-timestamp">
                {msg.timestamp.toLocaleTimeString()}
              </span>
              <span className="console-text">{msg.text}</span>
            </div>
          ))
        )}
        <div ref={consoleEndRef} />
      </div>
    </div>
  );
};

export default ConsoleOutput;
