import { JSX } from "react/jsx-runtime";
import { createPortal } from "react-dom";
import { useDispatch } from "react-redux";
import { TReduxDispatch } from "@src/types";
import { closeSIRModalWindow } from "@src/store/slices/SIRModalWindow.js";
import styles from "./styles/SIRModalWindow.module.css";

function SIRModalWindow({ textOption }: { textOption: number }): JSX.Element {
  const dispatch: TReduxDispatch = useDispatch();
  const modalWindowRenderingElement: Element | null | undefined = document.getElementById("modal_window_container")?.firstElementChild;

  return createPortal(
    <div className={styles["scan-mw-container__sir-modal-window"] + " " + (textOption === 1) ? styles["scan-mw-container__sir-modal-window_time-expire"] :
    styles["scan-mw-container__sir-modal-window_data-deletion"]}>
      <h3 className={styles["sir-modal-window__header"]}>{textOption === 1 ? ("Время авторизации") : ("Данные авторизации")}</h3>
      <img className={styles["sir-modal-window__cross-icon"]} src="../../src/components/main_page/SIRModalWindow/assets/icons/cross.svg"
      alt="закрыть модальное окно иконка крестик" onClick={() => dispatch(closeSIRModalWindow(""))} />
      <p className={styles["sir-modal-window__paragraph"]}>{textOption === 1 ? ("Ваше время авторизации вышло. Если вы хотите продолжить пользоваться основным" +
      " функционалом сайта, пожалуйста, перейдите на страницу авторизации и войдите в ваш аккаунт снова") : ("Данные авторизации были удалены из хранилища сайта в" +
      " результате пользовательских действий или программной ошибки. Если вы хотите продолжить пользоваться основным функционалом сайта, пожалуйста, перейдите на страницу" +
      " авторизации и войдите в ваш аккаунт снова")}</p>
    </div>,
  modalWindowRenderingElement as Element);
}

export default SIRModalWindow