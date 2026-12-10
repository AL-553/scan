import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isLoginValid: false,
    isPasswordValid: false
};
const signInInputsSlice = createSlice({
    name: "signInInputs",
    initialState,
    reducers: {
        setLoginInputValid(state) {
            state.isLoginValid = true;
        },
        setPasswordInputValid(state) {
            state.isPasswordValid = true;
        },
        resetSignInInputsStateProperty(state, action) {
            const stateProperty = action.payload;

            state[stateProperty] = initialState[stateProperty];
        }
    }
});
const { setLoginInputValid, setPasswordInputValid, resetSignInInputsStateProperty } = signInInputsSlice.actions;
const signInInputsReducer = signInInputsSlice.reducer;

export { setLoginInputValid, setPasswordInputValid, resetSignInInputsStateProperty };
export default signInInputsReducer