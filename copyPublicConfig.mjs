import path from "path";

// Static configuration extracted from `copyPublicFile.mjs`.
// You can override these via environment variables if needed.
export const sourceDir = process.env.SOURCE_DIR
  ? path.resolve(process.env.SOURCE_DIR)
  : path.resolve("packages/app/public");

export const targetDir = process.env.TARGET_DIR
  ? path.resolve(process.env.TARGET_DIR)
  : path.resolve("packages/test/public");

