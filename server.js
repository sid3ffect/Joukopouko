require("dotenv").config();
const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");
const express = require("express");

const PORT = parseInt(process.env.PORT || "3000", 10);
const DIST_DIR = path.join(__dirname, "dist");

if (!fs.existsSync(path.join(DIST_DIR, "index.html"))) {
  console.log("[SERVER] dist/ puuttuu — ajetaan npm run build...");
  execSync("node scripts/build-static.js", { stdio: "inherit", cwd: __dirname });
}

const app = express();

app.use(
  express.static(DIST_DIR, {
    setHeaders: (res, filePath) => {
      if (filePath.endsWith("sw.js") || filePath.endsWith("manifest.webmanifest")) {
        res.setHeader("Cache-Control", "no-cache");
      }
    },
  })
);

app.listen(PORT, () => {
  console.log(`\n🚌 Jouko (100 % staattinen PWA) käynnissä: http://localhost:${PORT}\n`);
});
