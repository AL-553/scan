import { JSX } from "react/jsx-runtime";
import { InputEvent, KeyboardEvent, useContext, useEffect } from "react";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { IFormInputsContextObject, IReduxStoreState, TReduxDispatch, TReduxSelector } from "@src/types";
import { FIRefsObjectContext } from "@src/scripts/contexts";
import { setLoginWrong, resetSignInInputsWRVStateProperty } from "@src/store/slices/signInInputsWRValues.js";
import { setLoginInputValue } from "@src/store/slices/signInInputsValueSaving.js";
import { setLoginInputValid, resetSignInInputsStateProperty } from "@src/store/slices/signInInputs.js";
import FillFieldParagraph from "../FillFieldParagraphContainer/FillFieldParagraphContainer";
import WrongLoginPasswordParagraphs from "../WrongLoginPasswordParagraphs/WrongLoginPasswordParagraphs";
import styles from "./styles/LoginInput.module.css";

function LoginInput(): JSX.Element {
  const FIRefsObject: IFormInputsContextObject | null = useContext(FIRefsObjectContext);
  const typedUseSelector: TypedUseSelectorHook<TReduxSelector> = useSelector;
  const dispatch: TReduxDispatch = useDispatch();
  const signInState: string = typedUseSelector((state: IReduxStoreState) => state.signIn.signInState);
  const isLoginInputWrongValueState: boolean = typedUseSelector((state: IReduxStoreState) => state.signInInputsWRV.isLoginInputWrongValue);
  const loginInputValueState: string = typedUseSelector((state: IReduxStoreState) => state.signInInputsValueSaving.loginInputValue);
  const isLoginValidState: boolean = typedUseSelector((state: IReduxStoreState) => state.signInInputs.isLoginValid);

  const loginInputInputHandler: (event: InputEvent<HTMLInputElement>) => void = (event) => {
    dispatch(resetSignInInputsWRVStateProperty("isLoginInputWrongValue"));
    dispatch(setLoginInputValue(event.currentTarget.value));
    if(event.currentTarget.value.startsWith("+")) {
      if(event.currentTarget.value === "+7") {
        event.currentTarget.value = "+7 ";
      }
      if(/^\+7 [0-9]{3}$/.test(event.currentTarget.value)) {
        event.currentTarget.value = event.currentTarget.value + " ";
      }
      if(/^\+7 [0-9]{3} [0-9]{3}$/.test(event.currentTarget.value)) {
        event.currentTarget.value = event.currentTarget.value + " ";
      }
      if(/^\+7 [0-9]{3} [0-9]{3} [0-9]{2}$/.test(event.currentTarget.value)) {
        event.currentTarget.value = event.currentTarget.value + " ";
      }
    }
    if(event.currentTarget.checkValidity()) {
      if(!isLoginValidState) {
        dispatch(setLoginInputValid());
      }
    }
    else {
      if(isLoginValidState) {
        dispatch(resetSignInInputsStateProperty("isLoginValid"));
      }
    }
  }
  const loginInputKeyDownHandler: (event: KeyboardEvent<HTMLInputElement>) => void = (event) => {
    if(event.currentTarget.value.startsWith("+7") && event.currentTarget.value.includes(" ")) {
      if(event.key === "Backspace") {
        if(event.currentTarget.value.lastIndexOf(" ") === event.currentTarget.value.length - 1) {
          event.currentTarget.value = event.currentTarget.value.slice(0, event.currentTarget.value.length - 1);
        }
        else {
          event.currentTarget.value = event.currentTarget.value.slice(0, event.currentTarget.value.length);
        }
      }
    }
  }

  useEffect(() => {
    if(signInState === "not signed in (wrong login)") {
      dispatch(setLoginWrong());
    }
  }, [signInState]);

  return (
    <>
      <label className={styles["authorization-form__login-label"]} htmlFor="auth-form-login-input">Логин или номер телефона:</label>
      <input ref={FIRefsObject?.loginInputRefValue} id="auth-form-login-input" className={[styles["authorization-form__login-input"], isLoginInputWrongValueState &&
      (styles["authorization-form__login-input_invalid"])].filter(Boolean).join(" ")} type="text" value={loginInputValueState} required
      onInput={(event: InputEvent<HTMLInputElement>) => loginInputInputHandler(event)} onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => loginInputKeyDownHandler(event)} />
      {/* <FillFieldParagraph /> */}
      {isLoginInputWrongValueState && (<WrongLoginPasswordParagraphs whichInput="login input" />)}
    </>
  );
}

export default LoginInput