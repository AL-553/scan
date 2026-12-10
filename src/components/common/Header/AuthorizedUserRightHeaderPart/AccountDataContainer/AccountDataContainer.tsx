import { JSX } from "react/jsx-runtime";
import styles from "./styles/AccountDataContainer.module.css";

function AccountData(): JSX.Element {
  return (
    <>
      <div className={styles["scan-header__used-company-limit-company-paragraphs-container"]}>
        <p className={styles["scan-header__used-company-paragraph"]}>Использовано компаний</p>
        <p className={styles["scan-header__company-limit-paragraph"]}>Лимит по компаниям</p>
      </div>
      <div className={styles["scan-header__used-company-limit-company-spans-container"]}>
        <span className={styles["scan-header__used-company-span"]}>0{/*{JSON.parse(localStorage.getItem("accountData") as string).eventFiltersInfo.usedCompanyCount}*/}</span>
        <span className={styles["scan-header__company-limit-span"]}>5{/*{JSON.parse(localStorage.getItem("accountData") as string).eventFiltersInfo.companyLimit}*/}</span>
      </div>
    </>
  );
}

export default AccountData