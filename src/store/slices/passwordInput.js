import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    passwordInputType: "password",
    isEyeIconVisible: false
};
const passwordInputSlice = createSlice({
    name: "passwordInput",
    initialState,
    reducers: {
        setTypeText(state) {
            state.passwordInputType = "text";
        },
        setEyeIconVisible(state) {
            state.isEyeIconVisible = true;
        },
        resetPasswordInputStateProperty(state, action) {
            const stateProperty = action.payload;

            state[stateProperty] = initialState[stateProperty];
        }
    }
});
const { setTypeText, setEyeIconVisible, resetPasswordInputStateProperty } = passwordInputSlice.actions;
const passwordInputReducer = passwordInputSlice.reducer;

export { setTypeText, setEyeIconVisible, resetPasswordInputStateProperty };
export default passwordInputReducer