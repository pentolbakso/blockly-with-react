import React, { useState, useCallback, useRef } from "react";
import { useParams } from "react-router-dom";
import BlocklyWorkspace from "../components/BlocklyWorkspace/BlocklyWorkspace";
import CodeViewer from "../components/CodeViewer/CodeViewer";
import ConsoleOutput, {
  type ConsoleMessage,
} from "../components/ConsoleOutput/ConsoleOutput";
import ControlPanel from "../components/ControlPanel/ControlPanel";
import { useBlockly } from "../hooks/useBlockly";
import { toolboxConfig } from "../utils/toolboxConfig";
import "./WorkspacePage.css";

const WorkspacePage: React.FC = () => {
  const { workspaceId = "default" } = useParams<{ workspaceId: string }>();
  const [messages, setMessages] = useState<ConsoleMessage[]>([]);
  const [isCodeVisible, setIsCodeVisible] = useState(false);
  const messageIdRef = useRef(0);

  const { blocklyDivRef, code, isLoading, clearWorkspace } = useBlockly({
    toolboxConfig,
    workspaceId,
  });

  const addMessage = useCallback(
    (text: string, type: ConsoleMessage["type"] = "log") => {
      const newMessage: ConsoleMessage = {
        id: `msg-${messageIdRef.current++}`,
        text,
        type,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, newMessage]);
    },
    []
  );

  const runCode = useCallback(async () => {
    // Clear console before running
    setMessages([]);

    // Override console.log
    const originalConsoleLog = console.log;
    const originalConsoleError = console.error;
    const originalConsoleWarn = console.warn;

    console.log = (...args: any[]) => {
      addMessage(args.join(" "), "log");
      originalConsoleLog.apply(console, args);
    };

    console.error = (...args: any[]) => {
      addMessage(args.join(" "), "error");
      originalConsoleError.apply(console, args);
    };

    console.warn = (...args: any[]) => {
      addMessage(args.join(" "), "warn");
      originalConsoleWarn.apply(console, args);
    };

    // Add console.clear support
    const originalConsoleClear = console.clear;
    console.clear = () => {
      setMessages([]);
      originalConsoleClear.apply(console);
    };

    // Wrap code in async function for await support
    const wrappedCode = `
      (async function() {
        try {
          ${code}
        } catch (error) {
          console.error('Runtime Error: ' + error.message);
        }
      })();
    `;

    try {
      // Execute the generated code
      eval(wrappedCode);
      addMessage("Code executed successfully!", "info");
    } catch (error: any) {
      addMessage(`Execution Error: ${error.message}`, "error");
    }

    // Restore original console methods
    console.log = originalConsoleLog;
    console.error = originalConsoleError;
    console.warn = originalConsoleWarn;
    console.clear = originalConsoleClear;
  }, [code, addMessage]);

  const handleClearConsole = useCallback(() => {
    setMessages([]);
  }, []);

  const handleToggleCode = useCallback(() => {
    setIsCodeVisible((prev) => !prev);
  }, []);

  const handleClearWorkspace = useCallback(() => {
    clearWorkspace();
    setMessages([]);
  }, [clearWorkspace]);

  return (
    <div className="workspace-page">
      <header className="workspace-header">
        <ControlPanel
          onRun={runCode}
          onClear={handleClearConsole}
          onShowCode={handleToggleCode}
          isCodeVisible={isCodeVisible}
          workspaceName={`Workspace ${workspaceId}`}
        />
      </header>

      <div className="workspace-content">
        <div className="workspace-main">
          <BlocklyWorkspace blocklyRef={blocklyDivRef} isLoading={isLoading} />
        </div>

        <div className="workspace-sidebar">
          {isCodeVisible && (
            <CodeViewer code={code} title="Generated JavaScript" />
          )}
          <ConsoleOutput messages={messages} onClear={handleClearConsole} />
        </div>
      </div>
    </div>
  );
};

export default WorkspacePage;
