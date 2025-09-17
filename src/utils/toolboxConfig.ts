import * as Blockly from "blockly";

export const toolboxConfig: Blockly.utils.toolbox.ToolboxDefinition = {
  kind: "categoryToolbox",
  contents: [
    {
      kind: "category",
      name: "Perintah",
      colour: "120",
      contents: [
        { kind: "block", type: "print_block" },
        { kind: "block", type: "wait_block" },
        { kind: "block", type: "clear_block" },
      ],
    },
    {
      kind: "category",
      name: "Logika",
      colour: "210",
      contents: [
        { kind: "block", type: "controls_if" },
        { kind: "block", type: "controls_ifelse" },
        { kind: "block", type: "logic_compare" },
        { kind: "block", type: "logic_operation" },
        { kind: "block", type: "logic_negate" },
        { kind: "block", type: "logic_boolean" },
      ],
    },
    {
      kind: "category",
      name: "Perulangan",
      colour: "290",
      contents: [
        { kind: "block", type: "controls_repeat" },
        { kind: "block", type: "controls_whileUntil" },
        {
          kind: "block",
          type: "controls_for",
          inputs: {
            FROM: { block: { type: "math_number", fields: { NUM: 0 } } },
            TO: { block: { type: "math_number", fields: { NUM: 10 } } },
            BY: { block: { type: "math_number", fields: { NUM: 1 } } },
          },
        },
      ],
    },
    {
      kind: "category",
      name: "Matematika",
      colour: "230",
      contents: [
        { kind: "block", type: "math_number", fields: { NUM: 0 } },
        { kind: "block", type: "math_arithmetic" },
        {
          kind: "block",
          type: "math_random_int",
          inputs: {
            FROM: { block: { type: "math_number", fields: { NUM: 1 } } },
            TO: { block: { type: "math_number", fields: { NUM: 100 } } },
          },
        },
      ],
    },
    {
      kind: "category",
      name: "Teks",
      colour: "160",
      contents: [
        { kind: "block", type: "text" },
        { kind: "block", type: "text_join" },
        { kind: "block", type: "text_length" },
      ],
    },
    {
      kind: "category",
      name: "Variabel",
      colour: "330",
      custom: "VARIABLE",
    },
  ],
};
