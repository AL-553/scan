import { JSX } from "react/jsx-runtime";
import AuthorizationForm from "./AuthorizationForm/AuthorizationForm";
import styles from "./styles/AuthorizationContentContainer.module.css";

function AuthorizationContent(): JSX.Element {
  return (
    <section className={styles["scan-mc-container__authorization-container"]}>
      <div>
        <h1 className={styles["authorization-container__header"]}>ДЛЯ ОФОРМЛЕНИЯ ПОДПИСКИ НА ТАРИФ<br />НЕОБХОДИМО АВТОРИЗОВАТЬСЯ</h1>
        <img className={styles["authorization-container__people-key-image"]}
        src="../../src/components/authorization_page/AuthorizationContentContainer/assets/images/man_woman_dark_clothes_carry_big_green_key.png"
        alt="изображение мужчина женщина в тёмной одежде несут большой зелёный ключ" />
      </div>
      <AuthorizationForm />
    </section>
  );
}

export default AuthorizationContent