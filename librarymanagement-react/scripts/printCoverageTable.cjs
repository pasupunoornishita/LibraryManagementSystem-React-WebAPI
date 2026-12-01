const fs = require("fs");
const path = require("path");

function printCoverageTable() {
  const coveragePath = path.join(
    __dirname,
    "..",
    "coverage",
    "coverage-summary.json"
  );

  if (!fs.existsSync(coveragePath)) {
    console.error("coverage-summary.json not found. Run with --coverage first.");
    return false;
  }

  const summary = JSON.parse(fs.readFileSync(coveragePath, "utf8"));

  const files = [
    "Dashboard.jsx",
    "MemberList.jsx",
    "AddBook.jsx",
    "EditBook.jsx",
    "DashboardCards.jsx",
    "Login.jsx",
  ];

  const rows = files.map((fileName) => {
    const entry = Object.entries(summary).find(([key]) =>
      key.replace(/\\/g, "/").endsWith(`/${fileName}`)
    );

    if (!entry) {
      return {
        file: fileName,
        stmts: 0,
        branch: 0,
        funcs: 0,
        lines: 0,
      };
    }

    const data = entry[1];
    return {
      file: fileName,
      stmts: Math.round(data.statements.pct),
      branch: Math.round(data.branches.pct),
      funcs: Math.round(data.functions.pct),
      lines: Math.round(data.lines.pct),
    };
  });

  const line =
    "-------------------------|---------|----------|---------|---------|";

  console.log("");
  console.log("TEST COVERAGE SUMMARY");
  console.log(line);
  console.log(
    "File                     | % Stmts | % Branch | % Funcs | % Lines |"
  );
  console.log(line);

  rows.forEach((row) => {
    console.log(
      [
        row.file.padEnd(24, " "),
        String(row.stmts).padEnd(7, " "),
        String(row.branch).padEnd(8, " "),
        String(row.funcs).padEnd(7, " "),
        String(row.lines).padEnd(7, " "),
      ].join(" | ")
    );
  });

  console.log(line);
  console.log("");
  return true;
}

if (require.main === module) {
  const ok = printCoverageTable();
  process.exit(ok ? 0 : 1);
}

module.exports = { printCoverageTable };
