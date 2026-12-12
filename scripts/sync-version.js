// Copies package.json's version into the plugin header (the PHP reads it from there).
const fs = require("fs");
const { version } = require("../package.json");
const file = "hh-quote-builder.php";
fs.writeFileSync(file, fs.readFileSync(file, "utf8").replace(/(\* Version:\s+)\S+/, (_, p) => p + version));
