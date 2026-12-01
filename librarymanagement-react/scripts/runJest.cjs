const { spawnSync } = require("child_process");
const path = require("path");
const { printCoverageTable } = require("./printCoverageTable.cjs");

const args = process.argv.slice(2);
const jestCli = require.resolve("jest/bin/jest");

const result = spawnSync(process.execPath, [jestCli, ...args], {
  stdio: "inherit",
  cwd: path.join(__dirname, ".."),
  env: process.env,
});

const wantsCoverage = args.some(
  (arg) => arg === "--coverage" || arg.startsWith("--coverage=")
);

if (wantsCoverage) {
  printCoverageTable();
}

process.exit(result.status ?? 1);
