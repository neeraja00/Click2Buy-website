import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import PriceFormat from "../../components/PriceFormat";

describe("PriceFormat Component", () => {
  it("formats positive numeric amount as Indian Rupee (INR)", () => {
    render(<PriceFormat amount={1299} />);
    const textElement = screen.getByText(/1,299/i);
    expect(textElement).toBeInTheDocument();
  });

  it("handles 0 amount correctly", () => {
    render(<PriceFormat amount={0} />);
    const textElement = screen.getByText(/0/i);
    expect(textElement).toBeInTheDocument();
  });

  it("falls back gracefully when amount is null or undefined", () => {
    render(<PriceFormat amount={undefined} />);
    const textElement = screen.getByText(/0/i);
    expect(textElement).toBeInTheDocument();
  });

  it("applies custom classNames", () => {
    const { container } = render(
      <PriceFormat amount={500} className="font-bold text-red-500" />
    );
    const span = container.querySelector("span");
    expect(span).toHaveClass("font-bold", "text-red-500");
  });
});
