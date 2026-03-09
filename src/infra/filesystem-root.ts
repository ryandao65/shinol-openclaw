import path from "node:path";
import type { OpenClawConfig } from "../config/types.js";
import { isPathInside } from "./path-guards.js";

/**
 * Resolves the global filesystem root from config (option B: single root).
 * When set, all agent file operations are restricted to paths under this root.
 * Returns undefined when not configured (no global restriction).
 * On Windows, values like "F:" are normalized to "F:\" for consistent comparison.
 */
export function resolveFilesystemRoot(config?: OpenClawConfig): string | undefined {
  const raw = config?.filesystem?.root?.trim();
  if (!raw) {
    return undefined;
  }
  return path.resolve(raw);
}

/**
 * Asserts that the given absolute path is inside the filesystem root.
 * Throws with a clear message if the path is outside the root.
 * Use when filesystem.root is configured to enforce the global boundary.
 */
export function assertPathWithinFilesystemRoot(absolutePath: string, root: string): void {
  const resolvedPath = path.resolve(absolutePath);
  if (isPathInside(root, resolvedPath)) {
    return;
  }
  throw new Error(
    `Path is outside filesystem root (${root}): ${resolvedPath}. ` +
      "Set filesystem.root in config to restrict agent file access to a single root (e.g. F:\\ on Windows).",
  );
}
