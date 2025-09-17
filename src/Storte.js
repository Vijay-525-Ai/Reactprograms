import { configureStore, createSlice } from "@reduxjs/toolkit";

// ✅ Product slice
const productSlice = createSlice({
  name: "products",
  initialState: {
    Veg: [
      { id: 1, name: "Tomato", price: 30, image: "/images/tomato.jpeg" },
      { id: 2, name: "Potato", price: 20, image: "/images/potato.jpeg" },
      { id: 3, name: "Onion", price: 25, image: "/images/onion.jpeg" },
      { id: 4, name: "Carrot", price: 40, image: "/images/carrot.jpeg" },
      { id: 5, name: "Cabbage", price: 35, image: "/images/cabbage.jpeg" },
      { id: 6, name: "drumstick", price: 60, image: "/images/drumstick.jpeg" },
      { id: 7, name: "ladyfinger", price: 55, image: "/images/ladyfinger.jpeg" },
      { id: 8, name: "dondakayya", price: 45, image: "/images/dondakayya.jpeg" },
      { id: 9, name: "radish", price: 50, image: "/images/radish.jpeg" },
      { id: 10, name: "cumcumber", price: 70, image: "/images/cumcumber.jpeg" },
      { id: 11, name: "beans", price: 80, image: "/images/beans.jpeg" },
    ],
    Nonveg: [
      { id: 1, name: "Chicken", price: 200, image: "/images/chicken.jpeg" },
      { id: 2, name: "Mutton", price: 500, image: "/images/mutton.jpeg" },
      { id: 3, name: "Fish", price: 300, image: "/images/fish.jpeg" },
      { id: 4, name: "Prawns", price: 400, image: "/images/prawns.jpeg" },
      { id: 5, name: "Lobster", price: 100, image: "/images/lobstar.jpeg" },
    ],
    Chocolate: [
      { id: 1, name: "Dairy Milk", price: 50, image: "/images/dairymilk.jpeg" },
      { id: 2, name: "KitKat", price: 40, image: "/images/kitkat.jpeg" },
      { id: 3, name: "5 Star", price: 30, image: "/images/5 star.jpeg" },
      { id: 4, name: "Snickers", price: 20, image: "/images/snickers.jpeg" },
      { id: 5, name: "Dark Chocolate", price: 200, image: "/images/darkchocolate.jpeg" },
    ],
    Milk: [
      { id: 1, name: "Vanilla", price: 60, image: "/images/venila.jpeg" },
      { id: 2, name: "Butterscotch", price: 50, image: "/images/butterscotch.jpeg" },
      { id: 3, name: "Strawberry", price: 55, image: "/images/strawberry.jpeg" },
      { id: 4, name: "Blackberry", price: 70, image: "/images/blackberry.jpeg" },
      { id: 5, name: "Oreo", price: 80, image: "/images/oreo.jpeg" },
    ],
  },
  reducers: {},
});

// ✅ Cart slice
const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      const item = state.find((i) => i.id === action.payload.id);
      if (item) item.quantity++;
      else state.push({ ...action.payload, quantity: 1 });
    },
    removeFromCart: (state, action) => state.filter((i) => i.id !== action.payload.id),
    increaseQuantity: (state, action) => {
      const item = state.find((i) => i.id === action.payload.id);
      if (item) item.quantity++;
    },
    decreaseQuantity: (state, action) => {
      const item = state.find((i) => i.id === action.payload.id);
      if (item) {
        if (item.quantity > 1) item.quantity--;
        else return state.filter((i) => i.id !== action.payload.id);
      }
    },
    clearCart: () => [], // ✅ clear cart after order
  },
});

// ✅ Orders slice
const ordersSlice = createSlice({
  name: "orders",
  initialState: [],
  reducers: {
    addOrder: (state, action) => {
      state.push(action.payload);
    },
  },
});

// ✅ Export actions
export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } =
  cartSlice.actions;
export const { addOrder } = ordersSlice.actions;

// ✅ Create store
const store = configureStore({
  reducer: {
    products: productSlice.reducer,
    cart: cartSlice.reducer,
    orders: ordersSlice.reducer,
  },
});

export default store;
