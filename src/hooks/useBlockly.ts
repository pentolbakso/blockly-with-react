import { useEffect, useRef, useState, useCallback } from "react";
import * as Blockly from "blockly";
import { javascriptGenerator } from "blockly/javascript";
import { serialization } from "blockly";
import "../blocks/customBlocks";
import "../blocks/generators";

export interface UseBlocklyOptions {
  toolboxConfig: Blockly.utils.toolbox.ToolboxDefinition;
  workspaceId?: string;
  initialState?: any;
  onWorkspaceChange?: (workspace: Blockly.WorkspaceSvg) => void;
  onCodeChange?: (code: string) => void;
}

export const useBlockly = ({
  toolboxConfig,
  workspaceId = "default",
  initialState,
  onWorkspaceChange,
  onCodeChange,
}: UseBlocklyOptions) => {
  const blocklyDivRef = useRef<HTMLDivElement>(null);
  const workspaceRef = useRef<Blockly.WorkspaceSvg | null>(null);
  const [workspace, setWorkspace] = useState<Blockly.WorkspaceSvg | null>(null);
  const [code, setCode] = useState<string>("");
  const [isLoading, setIsLoading] = useState(true);

  // Debounced code generation
  const updateCode = useCallback(
    (workspace: Blockly.WorkspaceSvg) => {
      try {
        const generatedCode = javascriptGenerator.workspaceToCode(workspace);
        setCode(generatedCode);
        onCodeChange?.(generatedCode);
      } catch (error) {
        console.error("Error generating code:", error);
      }
    },
    [onCodeChange]
  );

  // Initialize workspace
  useEffect(() => {
    if (!blocklyDivRef.current || workspaceRef.current) return;

    const newWorkspace = Blockly.inject(blocklyDivRef.current, {
      toolbox: toolboxConfig,
      grid: {
        spacing: 20,
        length: 3,
        colour: "#ccc",
        snap: true,
      },
      zoom: {
        controls: true,
        wheel: true,
        startScale: 1.0,
        maxScale: 3,
        minScale: 0.3,
        scaleSpeed: 1.2,
      },
      trashcan: true,
      media: "/media/",
      theme: Blockly.Themes.Classic,
    });

    workspaceRef.current = newWorkspace;
    setWorkspace(newWorkspace);

    // Load initial state or default blocks
    if (initialState) {
      serialization.workspaces.load(initialState, newWorkspace);
    } else {
      // Load default welcome block
      const defaultState = {
        blocks: {
          blocks: [
            {
              type: "print_block",
              x: 20,
              y: 20,
              inputs: {
                TEXT: {
                  block: {
                    type: "text",
                    fields: {
                      TEXT: `Workspace: ${workspaceId}`,
                    },
                  },
                },
              },
            },
          ],
        },
      };
      serialization.workspaces.load(defaultState, newWorkspace);
    }

    // Setup change listener with debounce
    let changeTimer: ReturnType<typeof setTimeout>;
    const handleChange = () => {
      clearTimeout(changeTimer);
      changeTimer = setTimeout(() => {
        updateCode(newWorkspace);
        onWorkspaceChange?.(newWorkspace);
      }, 200); // 200ms debounce
    };

    newWorkspace.addChangeListener(handleChange);
    updateCode(newWorkspace);
    setIsLoading(false);

    // Cleanup
    return () => {
      clearTimeout(changeTimer);
      newWorkspace.removeChangeListener(handleChange);
      newWorkspace.dispose();
      workspaceRef.current = null;
      setWorkspace(null);
    };
  }, [workspaceId]); // Re-create workspace when ID changes

  // Save workspace state
  const saveWorkspace = useCallback(() => {
    if (!workspace) return null;
    return serialization.workspaces.save(workspace);
  }, [workspace]);

  // Load workspace state
  const loadWorkspace = useCallback(
    (state: any) => {
      if (!workspace) return;
      workspace.clear();
      serialization.workspaces.load(state, workspace);
      updateCode(workspace);
    },
    [workspace, updateCode]
  );

  // Clear workspace
  const clearWorkspace = useCallback(() => {
    if (!workspace) return;
    workspace.clear();
    setCode("");
  }, [workspace]);

  // Get workspace as XML (for backward compatibility)
  const getXml = useCallback(() => {
    if (!workspace) return "";
    const dom = Blockly.Xml.workspaceToDom(workspace);
    return Blockly.Xml.domToText(dom);
  }, [workspace]);

  // Load from XML
  const loadXml = useCallback(
    (xml: string) => {
      if (!workspace) return;
      workspace.clear();
      const dom = Blockly.utils.xml.textToDom(xml);
      Blockly.Xml.domToWorkspace(dom, workspace);
      updateCode(workspace);
    },
    [workspace, updateCode]
  );

  return {
    blocklyDivRef,
    workspace,
    code,
    isLoading,
    saveWorkspace,
    loadWorkspace,
    clearWorkspace,
    getXml,
    loadXml,
  };
};
