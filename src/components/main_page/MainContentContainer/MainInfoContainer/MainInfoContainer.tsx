import { JSX } from "react/jsx-runtime";
import { Link } from "react-router";
import { TypedUseSelectorHook, useSelector } from "react-redux";
import { TReduxSelector, IReduxStoreState } from "@src/types";
import styles from "./styles/MainInfoContainer.module.css";

function MainInfo(): JSX.Element {
  const typedUseSelector: TypedUseSelectorHook<TReduxSelector> = useSelector;
  const signInState: string = typedUseSelector((state: IReduxStoreState) => state.signIn.signInState);

  return (
    <section className={styles["scan-mc-container__main-info-container"]}>
      <div className={styles["main-info-container__text-button-container"]}>
        <h1 className={styles["main-info-container__main-header"]}>СЕРВИС ПО ПОИСКУ<br />ПУБЛИКАЦИЙ О КОМПАНИИ<br />ПО ЕЁ ИНН</h1>
        <p className={styles["main-info-container__description-paragraph"]}>Комплексный анализ публикаций, получение данных в формате PDF на электронную почту</p>
        {signInState === "signed in" && (<Link to="/request_data"><button className={styles["main-info-container__request-data-button"]}>Запросить данные</button></Link>)}
      </div>
      <img className={styles["main-info-container__image"]}
      src="../../src/components/main_page/MainContentContainer/MainInfoContainer/assets/images/human_blue_shirt_manages_system_switch_button_surface_orange_mug.png"
      alt="изображение человек синяя рубашка управляет системой переключатель кнопка поверхность оранжевая кружка" />
    </section>
  );
}

export default MainInfo