import { JSX } from "react/jsx-runtime";
import styles from "./styles/WrongLoginPasswordParagraphs.module.css";

function WrongLoginPasswordParagraphs({ whichInput }: { whichInput: string }): JSX.Element {
  return (
    <p className={whichInput === "login input" ? styles["authorization-form__wrong-login-paragraph"] :
    styles["authorization-form__wrong-password-paragraph"]}>Неправильный {whichInput === "login input" ? "логин" : "пароль"}</p>
  );
}

export default WrongLoginPasswordParagraphs