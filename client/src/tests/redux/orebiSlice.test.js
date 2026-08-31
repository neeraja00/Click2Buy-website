import { describe, it, expect } from "vitest";
import orebiReducer, {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  deleteItem,
  resetCart,
  addToWishlist,
  deleteFromWishlist,
  addUser,
  removeUser,
  setOrderCount,
} from "../../redux/orebiSlice";

describe("Orebi Redux Slice", () => {
  const initialState = {
    userInfo: null,
    products: [],
    favoriteProducts: [],
    orderCount: 0,
  };

  it("should return the initial state", () => {
    expect(orebiReducer(undefined, { type: undefined })).toEqual(initialState);
  });

  it("should add a new product to the cart", () => {
    const product = { _id: "p1", name: "Laptop", price: 999 };
    const nextState = orebiReducer(initialState, addToCart(product));

    expect(nextState.products).toHaveLength(1);
    expect(nextState.products[0]).toEqual({
      _id: "p1",
      name: "Laptop",
      price: 999,
      quantity: 1,
    });
  });

  it("should increment quantity when adding existing item to cart", () => {
    const stateWithItem = {
      ...initialState,
      products: [{ _id: "p1", name: "Laptop", price: 999, quantity: 1 }],
    };

    const nextState = orebiReducer(stateWithItem, addToCart({ _id: "p1" }));
    expect(nextState.products[0].quantity).toBe(2);
  });

  it("should increase product quantity with increaseQuantity action", () => {
    const stateWithItem = {
      ...initialState,
      products: [{ _id: "p1", name: "Laptop", price: 999, quantity: 2 }],
    };

    const nextState = orebiReducer(stateWithItem, increaseQuantity("p1"));
    expect(nextState.products[0].quantity).toBe(3);
  });

  it("should decrease product quantity or remove if quantity is 1", () => {
    const stateWithTwo = {
      ...initialState,
      products: [{ _id: "p1", name: "Laptop", price: 999, quantity: 2 }],
    };

    const step1 = orebiReducer(stateWithTwo, decreaseQuantity("p1"));
    expect(step1.products[0].quantity).toBe(1);

    const step2 = orebiReducer(step1, decreaseQuantity("p1"));
    expect(step2.products).toHaveLength(0);
  });

  it("should delete an item by ID from the cart", () => {
    const stateWithItems = {
      ...initialState,
      products: [
        { _id: "p1", name: "Laptop", price: 999, quantity: 1 },
        { _id: "p2", name: "Mouse", price: 49, quantity: 1 },
      ],
    };

    const nextState = orebiReducer(stateWithItems, deleteItem("p1"));
    expect(nextState.products).toHaveLength(1);
    expect(nextState.products[0]._id).toBe("p2");
  });

  it("should reset the cart to empty", () => {
    const stateWithItems = {
      ...initialState,
      products: [{ _id: "p1", name: "Laptop", price: 999, quantity: 1 }],
    };

    const nextState = orebiReducer(stateWithItems, resetCart());
    expect(nextState.products).toEqual([]);
  });

  it("should handle wishlist add and delete", () => {
    const item = { _id: "fav1", name: "Headphones" };
    const step1 = orebiReducer(initialState, addToWishlist(item));
    expect(step1.favoriteProducts).toHaveLength(1);

    // Should not add duplicate to wishlist
    const step2 = orebiReducer(step1, addToWishlist(item));
    expect(step2.favoriteProducts).toHaveLength(1);

    const step3 = orebiReducer(step2, deleteFromWishlist("fav1"));
    expect(step3.favoriteProducts).toHaveLength(0);
  });

  it("should handle user authentication state (addUser, removeUser)", () => {
    const user = { id: "u1", name: "Jane", email: "jane@test.com" };
    const stateWithUser = orebiReducer(initialState, addUser(user));
    expect(stateWithUser.userInfo).toEqual(user);

    const stateLoggedOut = orebiReducer(stateWithUser, removeUser());
    expect(stateLoggedOut.userInfo).toBeNull();
  });

  it("should set and update order count", () => {
    const nextState = orebiReducer(initialState, setOrderCount(5));
    expect(nextState.orderCount).toBe(5);
  });
});
