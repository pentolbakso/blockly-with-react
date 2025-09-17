import { javascriptGenerator, Order } from "blockly/javascript";

javascriptGenerator.forBlock["print_block"] = function (block: any) {
  const value_text =
    javascriptGenerator.valueToCode(block, "TEXT", Order.NONE) || "''";
  const code = `console.log(${value_text});\n`;
  return code;
};

javascriptGenerator.forBlock["wait_block"] = function (block: any) {
  const value_duration =
    javascriptGenerator.valueToCode(block, "DURATION", Order.NONE) || "1";
  const code = `await new Promise(resolve => setTimeout(resolve, ${value_duration} * 1000));\n`;
  return code;
};

javascriptGenerator.forBlock["clear_block"] = function () {
  const code = `console.clear();\n`;
  return code;
};

javascriptGenerator.forBlock["custom_if"] = function (block: any) {
  const value_condition =
    javascriptGenerator.valueToCode(block, "CONDITION", Order.NONE) || "false";
  const statements_do = javascriptGenerator.statementToCode(block, "DO");
  const code = `if (${value_condition}) {\n${statements_do}}\n`;
  return code;
};

javascriptGenerator.forBlock["custom_if_else"] = function (block: any) {
  const value_condition =
    javascriptGenerator.valueToCode(block, "CONDITION", Order.NONE) || "false";
  const statements_do = javascriptGenerator.statementToCode(block, "DO");
  const statements_else = javascriptGenerator.statementToCode(block, "ELSE");
  const code = `if (${value_condition}) {\n${statements_do}} else {\n${statements_else}}\n`;
  return code;
};

javascriptGenerator.forBlock["custom_for_loop"] = function (block: any) {
  const value_from =
    javascriptGenerator.valueToCode(block, "FROM", Order.NONE) || "0";
  const value_to =
    javascriptGenerator.valueToCode(block, "TO", Order.NONE) || "10";
  const statements_do = javascriptGenerator.statementToCode(block, "DO");
  const code = `for (let i = ${value_from}; i <= ${value_to}; i++) {\n${statements_do}}\n`;
  return code;
};

javascriptGenerator.forBlock["custom_while_loop"] = function (block: any) {
  const value_condition =
    javascriptGenerator.valueToCode(block, "CONDITION", Order.NONE) || "false";
  const statements_do = javascriptGenerator.statementToCode(block, "DO");
  const code = `while (${value_condition}) {\n${statements_do}}\n`;
  return code;
};

javascriptGenerator.forBlock["custom_repeat"] = function (block: any) {
  const value_times =
    javascriptGenerator.valueToCode(block, "TIMES", Order.NONE) || "1";
  const statements_do = javascriptGenerator.statementToCode(block, "DO");
  const code = `for (let count = 0; count < ${value_times}; count++) {\n${statements_do}}\n`;
  return code;
};
