import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Badge from "@/components/ui/Badge";

describe("Badge", () => {
  it("renders with correct text", () => {
    render(<Badge variant="open">Open</Badge>);
    expect(screen.getByText("Open")).toBeInTheDocument();
  });

  it("renders label from variant when no children", () => {
    render(<Badge variant="open" />);
    expect(screen.getByText("open")).toBeInTheDocument();
  });

  it("applies correct styles for open variant", () => {
    render(<Badge variant="open" />);
    const badge = screen.getByText("open");
    expect(badge).toHaveClass("bg-blue-100");
  });

  it("applies correct styles for resolved variant", () => {
    render(<Badge variant="resolved" />);
    const badge = screen.getByText("resolved");
    expect(badge).toHaveClass("bg-emerald-100");
  });

  it("applies correct styles for cancelled variant", () => {
    render(<Badge variant="cancelled" />);
    const badge = screen.getByText("cancelled");
    expect(badge).toHaveClass("bg-red-100");
  });

  it("formats underscore variants with spaces", () => {
    render(<Badge variant="in_transit" />);
    expect(screen.getByText("in transit")).toBeInTheDocument();
  });

  it("renders on_hold variant", () => {
    render(<Badge variant="on_hold" />);
    const badge = screen.getByText("on hold");
    expect(badge).toHaveClass("bg-yellow-100");
  });
});
