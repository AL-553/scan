import { createSlice } from "@reduxjs/toolkit";

const initialState = { isAnimationPlaying: false };
const loaderAnimationSlice = createSlice({
    name: "loaderAnimation",
    initialState,
    reducers: {
        setLoaderAnimationPlay(state) {
            state.isAnimationPlaying = true;
        },
        resetLoaderAnimationState: () => initialState
    }
});
const { setLoaderAnimationPlay, resetLoaderAnimationState } = loaderAnimationSlice.actions;
const loaderAnimationReducer = loaderAnimationSlice.reducer;

export { setLoaderAnimationPlay, resetLoaderAnimationState };
export default loaderAnimationReducer