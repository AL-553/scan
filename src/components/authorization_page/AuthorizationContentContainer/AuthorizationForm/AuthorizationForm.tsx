import { JSX } from "react/jsx-runtime";
import { RefObject, useRef } from "react";
import { TypedUseSelectorHook, useSelector } from "react-redux";
import { IFormInputsContextObject, IReduxStoreState, TReduxSelector } from "@src/types";
import { FIRefsObjectContext } from "@src/scripts/contexts";
import AuthorizationFormHeader from "./AuthorizationFormHeader/AuthorizationFormHeader";
import AuthorizationFormInputsContainer from "./AuthorizationFormInputsContainer/AuthorizationFormInputsContainer";
import SignInButton from "./SignInButton/SignInButton";
import AuthorizationFormFooter from "./AuthorizationFormFooter/AuthorizationFormFooter";
import Loader from "@src/components/common/Loader/Loader";
import styles from "./styles/AuthorizationForm.module.css";

function AuthorizationForm(): JSX.Element {
  const typedUseSelector: TypedUseSelectorHook<TReduxSelector> = useSelector;
  const loginInputRef: RefObject<HTMLInputElement | null> = useRef(null);
  const passwordInputRef: RefObject<HTMLInputElement | null> = useRef(null);
  const signInState: string = typedUseSelector((state: IReduxStoreState) => state.signIn.signInState);
  const FIRefsObject: IFormInputsContextObject = {
    loginInputRefValue: loginInputRef,
    passwordInputRefValue: passwordInputRef
  };

  return (
    <form className={styles["authorization-container__form"]} noValidate>
      {signInState === "not signed in" ? (
        <>
          <AuthorizationFormHeader />
          <FIRefsObjectContext value={FIRefsObject}>
            <AuthorizationFormInputsContainer />
            <SignInButton />
          </FIRefsObjectContext>
          <p className={styles["authorization-form__recover-password-paragraph"]}>Сбросить пароль</p>
          <AuthorizationFormFooter />
        </>
      ) : signInState === "waiting to sign in" && (<Loader loaderPosition="authorization form" />)}
    </form>
  );
}

export default AuthorizationForm