import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { MemoryRouter } from "react-router-dom";
import SearchInput from "../../components/SearchInput";
import * as helpers from "../../helpers";

vi.mock("../../helpers", () => ({
  getData: vi.fn(),
}));

describe("SearchInput Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders search input field with placeholder", () => {
    render(
      <MemoryRouter>
        <SearchInput />
      </MemoryRouter>
    );

    const input = screen.getByPlaceholderText(/search products/i);
    expect(input).toBeInTheDocument();
  });

  it("allows user to type search term and calls API endpoint", async () => {
    const user = userEvent.setup();
    helpers.getData.mockResolvedValueOnce({
      success: true,
      products: [
        { _id: "1", name: "Wireless Headphones", price: 150 },
      ],
    });

    render(
      <MemoryRouter>
        <SearchInput />
      </MemoryRouter>
    );

    const input = screen.getByPlaceholderText(/search products/i);
    await user.type(input, "Headphones");

    expect(input.value).toBe("Headphones");

    await waitFor(() => {
      expect(helpers.getData).toHaveBeenCalledWith(
        expect.stringContaining("_search=Headphones")
      );
    });
  });

  it("clears input text when clear button is clicked", async () => {
    const user = userEvent.setup();
    helpers.getData.mockResolvedValue({ success: true, products: [] });

    render(
      <MemoryRouter>
        <SearchInput />
      </MemoryRouter>
    );

    const input = screen.getByPlaceholderText(/search products/i);
    await user.type(input, "Phone");

    expect(input.value).toBe("Phone");

    // Close button appears when there is text
    const closeBtn = screen.getByRole("button");
    await user.click(closeBtn);

    expect(input.value).toBe("");
  });
});
