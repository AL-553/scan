import { createSlice } from "@reduxjs/toolkit";
import { IADDisplayingSliceState } from "../../types";

const initialState: IADDisplayingSliceState = { accountDataDisplayState: "not display" };
const ADDisplayingSlice = createSlice({
    name: "accountDataDisplaying",
    initialState,
    reducers: {
        setAccountDataDisplay(state) {
            state.accountDataDisplayState = "display";
        },
    }
});