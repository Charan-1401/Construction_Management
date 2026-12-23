import { describe, it, expect } from "vitest";
import { cn, formatDate, timeAgo } from "@/lib/utils";

describe("cn", () => {
  it("merges class names", () => {
    expect(cn("text-red-500", "text-blue-500")).toBe("text-blue-500");
  });

  it("handles conditional classes", () => {
    expect(cn("base", false && "hidden")).toBe("base");
    expect(cn("base", true && "active")).toBe("base active");
  });
});

describe("formatDate", () => {
  it("formats a date string", () => {
    const result = formatDate("2026-01-15T00:00:00Z");
    expect(result).toContain("Jan");
    expect(result).toContain("15");
    expect(result).toContain("2026");
  });
});

describe("timeAgo", () => {
  it("returns 'Just now' for very recent dates", () => {
    const now = new Date().toISOString();
    expect(timeAgo(now)).toBe("Just now");
  });
});
