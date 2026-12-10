import { createSlice } from "@reduxjs/toolkit";

const SIRModalWindowInitialState = { whatTextOpen: "" };
const SIRModalWindowSlice = createSlice({
    name: "signInExpireModalWindow",
    initialState: SIRModalWindowInitialState,
    reducers: {
        openSIRModalWindowExpiration(state, action) {
            state.whatTextOpen = action.payload;
        },
        openSIRModalWindowDeletion(state, action) {
            state.whatTextOpen = action.payload;
        },
        closeSIRModalWindow(state, action) {
            state.whatTextOpen = action.payload;
        }
    }
});
const { openSIRModalWindowExpiration, openSIRModalWindowDeletion, closeSIRModalWindow } = SIRModalWindowSlice.actions;
const SIRModalWindowReducer = SIRModalWindowSlice.reducer;

export { openSIRModalWindowExpiration, openSIRModalWindowDeletion, closeSIRModalWindow };
export default SIRModalWindowReducer