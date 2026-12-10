import { JSX } from "react/jsx-runtime";
import styles from "./styles/AuthorizationFormFooter.module.css";

function AuthorizationFormFooter(): JSX.Element {
  return (
    <div className={styles["authorization-form__sign-in-through-container"]}>
      <p className={styles["authorization-form__sign-in-through-paragraph"]}>Войти через:</p>
      <div className={styles["authorization-form__sign-in-through-buttons-container"]}>
        <button type="button"><img
        src="../../src/components/authorization_page/AuthorizationContentContainer/AuthorizationForm/AuthorizationFormFooter/assets/icons/google_logo.svg"
        alt="войти через google иконка логотип компании google" /></button>
        <button type="button"><img
        src="../../src/components/authorization_page/AuthorizationContentContainer/AuthorizationForm/AuthorizationFormFooter/assets/icons/facebook_logo.svg"
        alt="войти через facebook иконка логотип социальной сети facebook" /></button>
        <button type="button"><img
        src="../../src/components/authorization_page/AuthorizationContentContainer/AuthorizationForm/AuthorizationFormFooter/assets/icons/yandex_logo.svg"
        alt="войти с помощью яндекс иконка логотип компании яндекс" /></button>
      </div>
    </div>
  );
}

export default AuthorizationFormFooter