import { JSX } from "react/jsx-runtime";
import { InputEvent, MouseEvent, RefObject, useContext, useEffect, useRef } from "react";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { IFormInputsContextObject, IReduxStoreState, TReduxDispatch, TReduxSelector } from "@src/types";
import { FIRefsObjectContext } from "@src/scripts/contexts";
import { resetPasswordInputStateProperty, setEyeIconVisible, setTypeText } from "@src/store/slices/passwordInput.js";
import { resetSignInInputsWRVStateProperty, setPasswordWrong } from "@src/store/slices/signInInputsWRValues.js";
import { setPasswordInputValue } from "@src/store/slices/signInInputsValueSaving.js";
import { resetSignInInputsStateProperty, setPasswordInputValid } from "@src/store/slices/signInInputs.js";
import WrongLoginPasswordParagraphs from "../WrongLoginPasswordParagraphs/WrongLoginPasswordParagraphs";
import styles from "./styles/PasswordInput.module.css";

function PasswordInput(): JSX.Element {
  const FIRefsObject: IFormInputsContextObject | null = useContext(FIRefsObjectContext);
  const typedUseSelector: TypedUseSelectorHook<TReduxSelector> = useSelector;
  const dispatch: TReduxDispatch = useDispatch();
  const eyeIconRef: RefObject<null> = useRef(null);
  const isPasswordInputFocused: RefObject<boolean> = useRef(false);
  const wasEyeIconClicked: RefObject<boolean> = useRef(false);
  const isPasswordInputWrongValueState: boolean = typedUseSelector((state: IReduxStoreState) => state.signInInputsWRV.isPasswordInputWrongValue);
  const passwordInputTypeState: string = typedUseSelector((state: IReduxStoreState) => state.passwordInput.passwordInputType);
  const passwordInputValueState: string = typedUseSelector((state: IReduxStoreState) => state.signInInputsValueSaving.passwordInputValue);
  const isEyeVisibleState: boolean = typedUseSelector((state: IReduxStoreState) => state.passwordInput.isEyeIconVisible);
  const signInState: string = typedUseSelector((state: IReduxStoreState) => state.signIn.signInState);
  const isPasswordValidState: boolean = typedUseSelector((state: IReduxStoreState) => state.signInInputs.isPasswordValid);

  const passwordInputClickHandler: () => void = () => {
    if(!isEyeVisibleState) {
      dispatch(setEyeIconVisible());
    }
  }
  const passwordInputInputHandler: (event: InputEvent<HTMLInputElement>) => void = (event) => {
    dispatch(resetSignInInputsWRVStateProperty("isPasswordInputWrongValue"));
    dispatch(setPasswordInputValue(event.currentTarget.value));
    if(event.currentTarget.checkValidity()) {
      if(!isPasswordValidState) {
        dispatch(setPasswordInputValid());
      }
    }
    else {
      if(isPasswordValidState) {
        dispatch(resetSignInInputsStateProperty("isPasswordValid"));
      }
    }
  }
  const passwordInputFocusHandler: () => void = () => {
    isPasswordInputFocused.current = true;
    if(!isEyeVisibleState) {
      dispatch(setEyeIconVisible());
    }
  }
  const passwordInputBlurHandler: () => void = () => {
    isPasswordInputFocused.current = false;
    if(!wasEyeIconClicked.current) {
      dispatch(resetPasswordInputStateProperty("isEyeIconVisible"));
    }
  }
  const passwordInputMouseEnterHandler: (event: MouseEvent<HTMLInputElement, globalThis.MouseEvent>) => void = (event) => {
    if(event.currentTarget.value !== "" && isPasswordInputFocused.current === false) {
      dispatch(setEyeIconVisible());
    }
  }
  const passwordInputMouseLeaveHandler: (event: MouseEvent<HTMLInputElement, globalThis.MouseEvent>) => void = (event) => {
    if(event.currentTarget.value !== "" && isPasswordInputFocused.current === false && event.relatedTarget !== eyeIconRef.current) {
      dispatch(resetPasswordInputStateProperty("isEyeIconVisible"));
    }
  }
  const eyeIconClickHandler: () => void = () => {
    if(passwordInputTypeState === "password") {
      dispatch(setTypeText());
    }
    else {
      dispatch(resetPasswordInputStateProperty("passwordInputType"));
    }
  }
  const eyeIconMouseDownHandler: () => void = () => {
    wasEyeIconClicked.current = true;
  }

  useEffect(() => {
    if(wasEyeIconClicked.current) {
      FIRefsObject?.passwordInputRefValue.current?.focus();
      FIRefsObject?.passwordInputRefValue.current?.setSelectionRange(FIRefsObject.passwordInputRefValue.current.value.length,
      FIRefsObject.passwordInputRefValue.current.value.length);
      wasEyeIconClicked.current = false;
    }
  }, [passwordInputTypeState]);
  useEffect(() => {
    if(signInState === "not signed in (wrong password)") {
      dispatch(setPasswordWrong());
    }
  }, [signInState]);

  return (
    <>
      <label className={styles["authorization-form__password-label"]} htmlFor="auth-form-password-input">Пароль:</label>
      <input ref={FIRefsObject?.passwordInputRefValue} id="auth-form-password-input" className={[styles["authorization-form__password-input"],
      isPasswordInputWrongValueState && (styles["authorization-form__password-input_invalid"])].filter(Boolean).join(" ")} type={passwordInputTypeState}
      value={passwordInputValueState} required onClick={passwordInputClickHandler} onInput={(event: InputEvent<HTMLInputElement>) => passwordInputInputHandler(event)}
      onFocus={passwordInputFocusHandler} onBlur={passwordInputBlurHandler}
      onMouseEnter={(event: MouseEvent<HTMLInputElement, globalThis.MouseEvent>) => passwordInputMouseEnterHandler(event)}
      onMouseLeave={(event: MouseEvent<HTMLInputElement, globalThis.MouseEvent>) => passwordInputMouseLeaveHandler(event)} />
      {isEyeVisibleState && (<img ref={eyeIconRef} className={styles["authorization-form__eye_icon"]}
      src={passwordInputTypeState === "text" ? "../../src/components/authorization_page/AuthorizationContentContainer/AuthorizationForm/PasswordInput/assets/icons/" +
      "crossed_out_eye_icon.svg" : "../../src/components/authorization_page/AuthorizationContentContainer/AuthorizationForm/PasswordInput/assets/icons/eye_icon.svg"}
      alt={passwordInputTypeState === "text" ? "скрыть пароль иконка перечёркнутый глаз" : "показать пароль иконка глаз"} onClick={eyeIconClickHandler}
      onMouseDown={eyeIconMouseDownHandler} />)}
      {isPasswordInputWrongValueState && (<WrongLoginPasswordParagraphs whichInput="password input" />)}
    </>
  );
}

export default PasswordInput