import { JSX } from "react/jsx-runtime";
import styles from "./styles/AuthorizationFormHeader.module.css";

function AuthorizationFormHeader(): JSX.Element {
  return (
    <div className={styles["authorization-form__sign-in-sign-up-text-container"]}>
      <p className={styles["authorization-form__sign-in-paragraph"]}>Вход</p>
      <p className={styles["authorization-form__sign-up-paragraph"]}>Регистрация</p>
    </div>
  );
}

export default AuthorizationFormHeader