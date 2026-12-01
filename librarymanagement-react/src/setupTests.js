import { TextEncoder, TextDecoder } from "util";
import "@testing-library/jest-dom";

global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

afterEach(() => {
  localStorage.clear();
  jest.clearAllMocks();
});
