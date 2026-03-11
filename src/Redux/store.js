import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slice";
import formReducer from "./formSlice";
const store = configureStore({
  reducer: {
    cart: cartReducer,
    form: formReducer,
  },
});
export default store;
