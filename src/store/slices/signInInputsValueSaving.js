import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    loginInputValue: "",
    passwordInputValue: ""
};
const signInInputsValueSavingSlice = createSlice({
    name: "signInInputsValueSaving",
    initialState,
    reducers: {
        setLoginInputValue(state, action) {
            state.loginInputValue = action.payload;
        },
        setPasswordInputValue(state, action) {
            state.passwordInputValue = action.payload;
        }
    }
});

const { setLoginInputValue, setPasswordInputValue } = signInInputsValueSavingSlice.actions;
const signInInputsValueSavingReducer = signInInputsValueSavingSlice.reducer;

export { setLoginInputValue, setPasswordInputValue };
export default signInInputsValueSavingReducer