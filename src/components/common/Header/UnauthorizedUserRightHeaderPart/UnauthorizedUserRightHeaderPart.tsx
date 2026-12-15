import { JSX } from "react/jsx-runtime";
import { Link } from "react-router";
import styles from "./styles/UnauthorizedUserRightHeaderPart.module.css";

function UnauthorizedUserRightHeaderPart(): JSX.Element {
  return (
    <div className={styles["scan-header__authorization-container"]}>
      <a className={styles["scan-header__sign-up-page-go-anchor"]}>Регистрация</a>
      <hr className={styles["scan-header__hr"]} />
      <Link to="/authorization"><button className={styles["scan-header__sign-in-button"]}>Вход</button></Link>
    </div>
  );
}

export default UnauthorizedUserRightHeaderPart