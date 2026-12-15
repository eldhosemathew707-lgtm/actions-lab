const fs = require("fs");
fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync("dist/index.html", "<h1>Hello from GitHub Actions</h1>");
console.log("built dist/index.html");
