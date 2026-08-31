import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import React from "react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import orebiReducer from "../../redux/orebiSlice";
import AddToCartButton from "../../components/AddToCartButton";

function renderWithStore(
  ui,
  {
    preloadedState = {
      orebiReducer: {
        products: [],
        favoriteProducts: [],
        userInfo: null,
        orderCount: 0,
      },
    },
  } = {}
) {
  const store = configureStore({
    reducer: { orebiReducer },
    preloadedState,
  });

  return {
    store,
    ...render(<Provider store={store}>{ui}</Provider>),
  };
}

describe("AddToCartButton Component", () => {
  const mockItem = {
    _id: "prod-123",
    name: "Classic Sneakers",
    price: 99,
  };

  it("renders 'Add to cart' button when item is not in cart", () => {
    renderWithStore(<AddToCartButton item={mockItem} />);
    expect(screen.getByRole("button", { name: /add to cart/i })).toBeInTheDocument();
  });

  it("dispatches addToCart and switches to quantity counter when clicked", async () => {
    const user = userEvent.setup();
    const { store } = renderWithStore(<AddToCartButton item={mockItem} />);

    const addButton = screen.getByRole("button", { name: /add to cart/i });
    await user.click(addButton);

    // Redux state updated
    expect(store.getState().orebiReducer.products).toHaveLength(1);
    expect(store.getState().orebiReducer.products[0].quantity).toBe(1);

    // Quantity display shown
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("renders quantity counter controls if item is already in cart", async () => {
    const preloadedState = {
      orebiReducer: {
        products: [{ ...mockItem, quantity: 2 }],
        favoriteProducts: [],
        userInfo: null,
        orderCount: 0,
      },
    };

    renderWithStore(<AddToCartButton item={mockItem} />, { preloadedState });
    expect(screen.getByText("2")).toBeInTheDocument();
  });
});
