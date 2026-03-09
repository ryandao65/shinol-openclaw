import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  assertPathWithinFilesystemRoot,
  resolveFilesystemRoot,
} from "./filesystem-root.js";

describe("resolveFilesystemRoot", () => {
  it("returns undefined when config has no filesystem.root", () => {
    expect(resolveFilesystemRoot(undefined)).toBeUndefined();
    expect(resolveFilesystemRoot({})).toBeUndefined();
    expect(resolveFilesystemRoot({ filesystem: {} })).toBeUndefined();
  });

  it("returns resolved path when filesystem.root is set", () => {
    const root = resolveFilesystemRoot({ filesystem: { root: "F:\\" } });
    expect(root).toBeDefined();
    expect(path.isAbsolute(root!)).toBe(true);
  });

  it("normalizes relative path to absolute", () => {
    const root = resolveFilesystemRoot({ filesystem: { root: "F:" } });
    expect(root).toBeDefined();
    expect(path.isAbsolute(root!)).toBe(true);
  });
});

describe("assertPathWithinFilesystemRoot", () => {
  it("does not throw when path is inside root", () => {
    const root = path.resolve("/data");
    expect(() =>
      assertPathWithinFilesystemRoot("/data/foo/bar", root),
    ).not.toThrow();
    expect(() =>
      assertPathWithinFilesystemRoot("/data", root),
    ).not.toThrow();
  });

  it("throws when path is outside root", () => {
    const root = path.resolve("/data");
    expect(() =>
      assertPathWithinFilesystemRoot("/other/file", root),
    ).toThrow(/outside filesystem root/);
    expect(() =>
      assertPathWithinFilesystemRoot("/data/../etc/passwd", root),
    ).toThrow(/outside filesystem root/);
  });
});
