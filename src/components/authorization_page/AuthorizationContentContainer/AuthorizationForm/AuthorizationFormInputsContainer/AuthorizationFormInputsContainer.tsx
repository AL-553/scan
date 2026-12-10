import { JSX } from "react/jsx-runtime";
import LoginInput from "../LoginInput/LoginInput";
import PasswordInput from "../PasswordInput/PasswordInput";
import styles from "./styles/AuthorizationFormInputsContainer.module.css";

function AuthorizationFormInputsContainer(): JSX.Element {
  return (
    <>
      <div className={styles["authorization-form__login-input-container"]}>
        <LoginInput />
      </div>
      <div className={styles["authorization-form__password-input-container"]}>
        <PasswordInput />
      </div>
    </>
  );
}

export default AuthorizationFormInputsContainer