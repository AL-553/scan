import { JSX } from "react/jsx-runtime";
import styles from "./styles/FillFieldParagraphContainer.module.css";

function FillFieldParagraph(): JSX.Element {
  return (
    <div className={styles["authorization-form__fill-paragraph-container"]}>
      <p className={styles["authorization-form__fill-paragraph"]}>Заполните это поле</p>
    </div>
  );
}

export default FillFieldParagraph