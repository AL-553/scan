import { JSX } from "react/jsx-runtime";
import styles from "./styles/Footer.module.css";

function Footer(): JSX.Element {
  return (
    <>
      <img className={styles["scan-footer__image"]} src="../../src/components/common/Footer/assets/icons/white_scan_logo.svg" alt="иконка белый логотип компании скан" />
      <div className={styles["scan-footer__contact-info-copyright-container"]}>
        <p className={styles["scan-footer__contact-info-paragraph"]}>г. Москва, Цветной б-р, 40<br />+7 495 771 21 11<br />info@skan.ru</p>
        <p className={styles["scan-footer__copyright-paragraph"]}>Copyright. 2022</p>
      </div>
    </>
  );
}

export default Footer