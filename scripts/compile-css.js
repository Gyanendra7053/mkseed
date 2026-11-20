const fs = require("fs");
const path = require("path");
const loader = require("@tailwindcss/turbopack");

const cssPath = path.resolve(__dirname, "../src/app/globals.css");
const outPath = path.resolve(__dirname, "../src/app/compiled-tailwind.css");
const cssContent = fs.readFileSync(cssPath, "utf8");

const ctx = {
  async: () => (err, result) => {
    if (err) {
      console.error("Tailwind build error:", err);
      process.exit(1);
    } else {
      fs.writeFileSync(outPath, result);
      console.log(`✓ Compiled Tailwind CSS (${(result.length / 1024).toFixed(1)} KB) -> ${outPath}`);
    }
  },
  getOptions: () => ({ base: path.resolve(__dirname, ".."), optimize: false }),
  resourcePath: cssPath,
  resource: cssPath,
  addDependency: () => {},
  addContextDependency: () => {},
};

loader.call(ctx, cssContent);
