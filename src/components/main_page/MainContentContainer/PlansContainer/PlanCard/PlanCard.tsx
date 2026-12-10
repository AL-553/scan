import { JSX } from "react/jsx-runtime";
import { IPlanCardProps } from "@src/types";
import styles from "./styles/PlanCard.module.css";

function PlanCard({ cardDataObject }: IPlanCardProps): JSX.Element {
  return (
    <article className={styles[`${cardDataObject.cardClassName}`]}>
      <div className={styles[`${cardDataObject.cardHeaderData.headerClassName}`]}>
        <div className={styles[`${cardDataObject.cardHeaderData.headerCCClassName}`]}>
          <h3 className={styles[`${cardDataObject.cardHeaderData.textHeaderClassName}`]}>{cardDataObject.cardHeaderData.textHeaderTextContent}</h3>
          <p className={styles[`${cardDataObject.cardHeaderData.DPClassName}`]}>{cardDataObject.cardHeaderData.DPTextContent}</p>
        </div>
        <img className={styles[`${cardDataObject.cardHeaderData.imageClassName}`]} src={cardDataObject.cardHeaderData.imageSource}
        alt={cardDataObject.cardHeaderData.altTagContent} />
      </div>
      <div className={styles["plan-card__body"]}>
        <span className={styles[`${cardDataObject.cardBodyData.DPSClassName}`]}>{cardDataObject.cardBodyData.DPSTextContent}</span>
        <span className={styles["plan-card__main-price-span"]}>{cardDataObject.cardBodyData.MPSTextContent}</span>
        {cardDataObject.cardHeaderData.textHeaderTextContent !== "Business" && (
          <p className={styles["plan-card__optional-payment-paragraph"]}>{cardDataObject.cardBodyData.OPPTextContent}</p>
        )}
        <p className={styles["plan-card__plan-includes-paragraph"]}>В тариф входит:</p>
        <ul className={styles["plan-card__options-list"]}>
          <li>{cardDataObject.cardBodyData.firstOLITextContent}</li>
          <li>{cardDataObject.cardBodyData.secondOLITextContent}</li>
          <li>{cardDataObject.cardBodyData.thirdOLITextContent}</li>
        </ul>
        <button className={styles["plan-card__button"]}>Подробнее</button>
      </div>
    </article>
  );
}

export default PlanCard