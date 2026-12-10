import { JSX } from "react/jsx-runtime";
import { MouseEvent, useContext } from "react";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { IFormInputsContextObject, IReduxStoreState, TReduxDispatch, TReduxSelector } from "@src/types";
import { FIRefsObjectContext } from "@src/scripts/contexts";
import { signInRequestSendAction } from "@src/store/slices/signIn";
import { resetSignInInputsWRVStateProperty } from "@src/store/slices/signInInputsWRValues.js";
import styles from "./styles/SignInButton.module.css";

function SignInButton(): JSX.Element {
  const FIRefsObject: IFormInputsContextObject | null = useContext(FIRefsObjectContext);
  const dispatch: TReduxDispatch = useDispatch();
  const typedUseSelector: TypedUseSelectorHook<TReduxSelector> = useSelector;
  const isPasswordInputWrongValueState: boolean = typedUseSelector((state: IReduxStoreState) => state.signInInputsWRV.isPasswordInputWrongValue);
  const isLoginValidState: boolean = typedUseSelector((state: IReduxStoreState) => state.signInInputs.isLoginValid);
  const isPasswordValidState: boolean = typedUseSelector((state: IReduxStoreState) => state.signInInputs.isPasswordValid);

  const clickableSignInButtonClickHandler: (event: MouseEvent<HTMLButtonElement>) => Promise<void> = async (event) => {
    event.preventDefault();
    if(isPasswordInputWrongValueState) {
      dispatch(resetSignInInputsWRVStateProperty("isPasswordInputWrongValue"));
    }
    await dispatch(signInRequestSendAction({
      loginValue: FIRefsObject?.loginInputRefValue?.current?.value as string,
      passwordValue: FIRefsObject?.passwordInputRefValue?.current?.value as string
    }));
  }
  const disabledSignInButtonClickHandler: (event: MouseEvent<HTMLButtonElement>) => void = (event) => {
    event.preventDefault();
    if(FIRefsObject?.loginInputRefValue?.current?.value === "") {
      FIRefsObject.loginInputRefValue?.current.reportValidity();
    }
    else if(FIRefsObject?.passwordInputRefValue?.current?.value === "") {
      FIRefsObject.passwordInputRefValue?.current.reportValidity();
    }
  }

  return (
    <button className={[styles["authorization-form__sign-in-button"], (isLoginValidState && isPasswordValidState) &&
    (styles["authorization-form__sign-in-button_clickable"])].filter(Boolean).join(" ")}
    onClick={(isLoginValidState && isPasswordValidState) ? (event: MouseEvent<HTMLButtonElement>) => clickableSignInButtonClickHandler(event) :
    (event: MouseEvent<HTMLButtonElement>) => disabledSignInButtonClickHandler(event)}>Войти</button>
  );
}

export default SignInButton