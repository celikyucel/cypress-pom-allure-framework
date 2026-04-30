const { spawnSync } = require("node:child_process");
const path = require("node:path");

delete process.env.ELECTRON_RUN_AS_NODE;

const cypressPackage = require.resolve("cypress/package.json");
const cypressBin = path.join(path.dirname(cypressPackage), "bin", "cypress");
const result = spawnSync(process.execPath, [cypressBin, ...process.argv.slice(2)], {
  env: process.env,
  stdio: "inherit"
});

if (result.error) {
  throw result.error;
}

process.exit(result.status ?? 1);
