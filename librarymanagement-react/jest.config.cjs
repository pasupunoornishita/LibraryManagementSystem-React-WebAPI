module.exports = {
  testEnvironment: "jsdom",
  roots: ["<rootDir>/src"],
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.js"],
  moduleNameMapper: {
    "\\.(css|less|scss|sass)$": "identity-obj-proxy",
    "\\.(jpg|jpeg|png|gif|webp|svg)$": "<rootDir>/src/__mocks__/fileMock.js",
  },
  transform: {
    "^.+\\.(js|jsx)$": "babel-jest",
  },
  testMatch: [
    "<rootDir>/src/__tests__/Dashboard.test.jsx",
    "<rootDir>/src/__tests__/MemberList.test.jsx",
    "<rootDir>/src/__tests__/AddBook.test.jsx",
    "<rootDir>/src/__tests__/EditBook.test.jsx",
    "<rootDir>/src/__tests__/DashboardCards.test.jsx",
    "<rootDir>/src/__tests__/Login.test.jsx",
  ],
  collectCoverageFrom: [
    "src/pages/Dashboard.jsx",
    "src/pages/Members/MemberList.jsx",
    "src/pages/Books/AddBook.jsx",
    "src/pages/Books/EditBook.jsx",
    "src/components/DashboardCards.jsx",
    "src/pages/Login.jsx",
  ],
  // json-summary only — avoid Jest's wide "text" table (filenames get truncated in Windows terminals)
  coverageReporters: ["json-summary"],
};
