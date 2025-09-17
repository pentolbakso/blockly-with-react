import * as Blockly from "blockly";

Blockly.Blocks["print_block"] = {
  init: function () {
    this.appendValueInput("TEXT")
      .setCheck(["String", "Number", "Boolean"])
      .appendField("cetak");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(120);
    this.setTooltip("Mencetak teks atau nilai ke console");
    this.setHelpUrl("");
  },
};

Blockly.Blocks["wait_block"] = {
  init: function () {
    this.appendValueInput("DURATION").setCheck("Number").appendField("tunggu");
    this.appendDummyInput().appendField("detik");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(120);
    this.setTooltip("Menunggu selama beberapa detik");
    this.setHelpUrl("");
  },
};

Blockly.Blocks["clear_block"] = {
  init: function () {
    this.appendDummyInput().appendField("bersihkan console");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(120);
    this.setTooltip("Membersihkan output console");
    this.setHelpUrl("");
  },
};

Blockly.Blocks["custom_if"] = {
  init: function () {
    this.appendValueInput("CONDITION").setCheck("Boolean").appendField("jika");
    this.appendStatementInput("DO").setCheck(null).appendField("maka");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(210);
    this.setTooltip("Menjalankan kode jika kondisi benar");
    this.setHelpUrl("");
  },
};

Blockly.Blocks["custom_if_else"] = {
  init: function () {
    this.appendValueInput("CONDITION").setCheck("Boolean").appendField("jika");
    this.appendStatementInput("DO").setCheck(null).appendField("maka");
    this.appendStatementInput("ELSE").setCheck(null).appendField("jika tidak");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(210);
    this.setTooltip("Menjalankan kode berbeda berdasarkan kondisi");
    this.setHelpUrl("");
  },
};

Blockly.Blocks["custom_for_loop"] = {
  init: function () {
    this.appendValueInput("FROM").setCheck("Number").appendField("ulangi dari");
    this.appendValueInput("TO").setCheck("Number").appendField("sampai");
    this.appendStatementInput("DO").setCheck(null).appendField("lakukan");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(290);
    this.setTooltip("Mengulangi kode dari nilai awal sampai nilai akhir");
    this.setHelpUrl("");
  },
};

Blockly.Blocks["custom_while_loop"] = {
  init: function () {
    this.appendValueInput("CONDITION")
      .setCheck("Boolean")
      .appendField("selama");
    this.appendStatementInput("DO").setCheck(null).appendField("lakukan");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(290);
    this.setTooltip("Mengulangi kode selama kondisi benar");
    this.setHelpUrl("");
  },
};

Blockly.Blocks["custom_repeat"] = {
  init: function () {
    this.appendValueInput("TIMES").setCheck("Number").appendField("ulangi");
    this.appendDummyInput().appendField("kali");
    this.appendStatementInput("DO").setCheck(null).appendField("lakukan");
    this.setPreviousStatement(true, null);
    this.setNextStatement(true, null);
    this.setColour(290);
    this.setTooltip("Mengulangi kode sejumlah tertentu");
    this.setHelpUrl("");
  },
};
