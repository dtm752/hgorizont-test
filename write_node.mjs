const fs = require("fs");
const src = fs.readFileSync("finmodel_fixed.xlsx");
try {
    fs.writeFileSync("docs/program/finmodel_node.xlsx", src);
    console.log("wrote via node to docs/program/finmodel_node.xlsx ok", src.length, "bytes");
} catch (e) {
    console.error("node write failed:", e.message);
}
