import { JSX } from "react/jsx-runtime";
import { useDispatch } from "react-redux";
import { TReduxDispatch } from "@src/types";
import { resetSignInStateProperty } from "@src/store/slices/signIn";
import styles from "./styles/UserPersonalDataContainer.module.css";

function UserPersonalData(): JSX.Element {
  const dispatch: TReduxDispatch = useDispatch();

  const signOutParagrapghClickHandler: () => void = () => {
    localStorage.removeItem("signInData");
    localStorage.removeItem("userProfileData");
    dispatch(resetSignInStateProperty("signInState"));
    dispatch(resetSignInStateProperty("accountDataDisplayState"));
  }

  return (
    <div className={styles["scan-header__account-info-container"]}>
      <div className={styles["scan-header__user-name-sign-out-container"]}>
        <p className={styles["scan-header__user-name-paragraph"]}>Антон Л.</p>
        <p className={styles["scan-header__sign-out-paragraph"]} onClick={signOutParagrapghClickHandler}>Выйти</p>
      </div>
      <div className={styles["scan-header__user-image-container"]}></div>
    </div>
  );
}

export default UserPersonalData