import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  form: [],
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    addProduct: (state, action) => {},
  },
});
export const {addProduct} = formSlice.actions;
export default formSlice.reducer;
