import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isLoginInputWrongValue: false,
    isPasswordInputWrongValue: false
};
const signInInputsWRVSlice = createSlice({
    name: "signInInputsWRValues",
    initialState,
    reducers: {
        setLoginWrong(state) {
            state.isLoginInputWrongValue = true;
        },
        setPasswordWrong(state) {
            state.isPasswordInputWrongValue = true;
        },
        resetSignInInputsWRVStateProperty(state, action) {
            const stateProperty = action.payload;

            state[stateProperty] = initialState[stateProperty];
        }
    }
});

const { setLoginWrong, setPasswordWrong, resetSignInInputsWRVStateProperty } = signInInputsWRVSlice.actions;
const signInInputsWRVReducer = signInInputsWRVSlice.reducer;

export { setLoginWrong, setPasswordWrong, resetSignInInputsWRVStateProperty };
export default signInInputsWRVReducer