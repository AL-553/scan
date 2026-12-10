import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import mainPageLinkReducer from "../store/slices/mainPageLink.js";
import signInInputsReducer from "../store/slices/signInInputs.js";
import passwordInputReducer from "../store/slices/passwordInput.js";
import signInReducer from "../store/slices/signIn";
import SIRModalWindowReducer from "../store/slices/SIRModalWindow.js";
import localStorageSignInRemovalReducer from "../store/slices/localStorageSignInRemoval.js";
import { wasLocalStorageSignInRemoval } from "../store/slices/localStorageSignInRemoval.js";
import loaderAnimationReducer from "../store/slices/loaderAnimation.js";
import signInInputsWRVReducer from "../store/slices/signInInputsWRValues.js";
import signInInputsValueSavingReducer from "../store/slices/signInInputsValueSaving.js";
import App from "../components/App";
import "../styles/common_styles.css";

const reactRoot = createRoot(document.getElementById("react_root"));
const reduxStore = configureStore({
  reducer: {
    mainPageLink: mainPageLinkReducer,
    signInInputs: signInInputsReducer,
    passwordInput: passwordInputReducer,
    signIn: signInReducer,
    SIRModalWindow: SIRModalWindowReducer,
    localStorageSignInRemoval: localStorageSignInRemovalReducer,
    loaderAnimation: loaderAnimationReducer,
    signInInputsWRV: signInInputsWRVReducer,
    signInInputsValueSaving: signInInputsValueSavingReducer
  }
});

window.addEventListener("storage", (event) => {
  if(event.key === "signInData" && event.newValue === null) {
    reduxStore.dispatch(wasLocalStorageSignInRemoval(true));
  }
});

reactRoot.render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={reduxStore}>
        <App />
      </Provider>
    </BrowserRouter>
  </StrictMode>
);

export { reduxStore }