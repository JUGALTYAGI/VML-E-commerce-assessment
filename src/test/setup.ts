import "@testing-library/jest-dom";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Automatically cleanup the DOM after each test
afterEach(() => {
  cleanup();
});
