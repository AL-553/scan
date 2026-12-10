import { createSlice } from "@reduxjs/toolkit";

const localStorageSignInRemovalInitialState = { wasRemoval: false };
const localStorageSignInRemovalSlice = createSlice({
    name: "localStorageSignInRemoval",
    initialState: localStorageSignInRemovalInitialState,
    reducers: {
        wasLocalStorageSignInRemoval(state, action) {
            state.wasRemoval = action.payload;
        },
        handledLocalStorageSignInRemoval(state, action) {
            state.wasRemoval = action.payload;
        }
    }
});
const { wasLocalStorageSignInRemoval, handledLocalStorageSignInRemoval } = localStorageSignInRemovalSlice.actions;
const localStorageSignInRemovalReducer = localStorageSignInRemovalSlice.reducer;

export { wasLocalStorageSignInRemoval, handledLocalStorageSignInRemoval };
export default localStorageSignInRemovalReducer