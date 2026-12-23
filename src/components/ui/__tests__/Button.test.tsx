import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Button from "@/components/ui/Button";

describe("Button", () => {
  it("renders children text", () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText("Click me")).toBeInTheDocument();
  });

  it("applies primary variant by default", () => {
    render(<Button data-testid="btn">Test</Button>);
    expect(screen.getByTestId("btn")).toHaveClass("bg-primary");
  });

  it("applies danger variant", () => {
    render(<Button variant="danger" data-testid="btn">Delete</Button>);
    expect(screen.getByTestId("btn")).toHaveClass("bg-danger");
  });

  it("disables when disabled prop is set", () => {
    render(<Button disabled data-testid="btn">Disabled</Button>);
    expect(screen.getByTestId("btn")).toBeDisabled();
  });
});
