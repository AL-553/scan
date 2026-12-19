import { JSX } from "react/jsx-runtime";
import { TypedUseSelectorHook, useSelector } from "react-redux";
import { TReduxSelector, IReduxStoreState } from "@src/types";
import AccountData from "./AccountDataContainer/AccountDataContainer";
import Loader from "../../Loader/Loader";
import UserPersonalData from "./UserPersonalDataContainer/UserPersonalDataContainer";
import styles from "./styles/AuthorizedUserRightHeaderPart.module.css";

function AuthorizedUserRightHeaderPart(): JSX.Element {
  const typedUseSelector: TypedUseSelectorHook<TReduxSelector> = useSelector;
  const accountDataDisplayState: string = typedUseSelector((state: IReduxStoreState) => state.signIn.accountDataDisplayState);

  return (
    <div className={styles["scan-header__account-company-info-container"]}>
      <div className={styles["scan-header__company-info-container"]}>
        {accountDataDisplayState === "display" ? (<AccountData />) : accountDataDisplayState === "account data receiving error occured" ? (<p
        className={styles["scan-header__error-message-paragraph"]}>Произошла ошибка при загрузке данных об<br />использованных компаниях и о лимите по компаниям.<br />
        Попробуйте перезагрузить страницу</p>) : accountDataDisplayState === "waiting to get account data" && (<Loader loaderPosition="header" />)}
      </div>
      <UserPersonalData />
    </div>
  );
}

export default AuthorizedUserRightHeaderPart