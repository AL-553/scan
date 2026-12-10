import { createSlice } from "@reduxjs/toolkit";

const initialState = { isLinkDisplay: false };
const mainPageLinkSlice = createSlice({
    name: "mainPageLink",
    initialState,
    reducers: {
        mainPageLinkDisplay(state) {
            state.isLinkDisplay = true;
        },
        resetMainPageLinkState: () => initialState
    }
});
const { mainPageLinkDisplay, resetMainPageLinkState } = mainPageLinkSlice.actions;
const mainPageLinkReducer = mainPageLinkSlice.reducer;

export { mainPageLinkDisplay, resetMainPageLinkState };
export default mainPageLinkReducer