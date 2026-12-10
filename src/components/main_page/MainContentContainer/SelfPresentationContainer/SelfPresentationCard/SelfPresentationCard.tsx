import { JSX } from "react/jsx-runtime";
import { ISelfPresentationCardProps } from "@src/types";
import styles from "./styles/SelfPresentationCard.module.css";

function SelfPresentationCard({ cardDataObject }: ISelfPresentationCardProps): JSX.Element {
  return (
    <div ref={cardDataObject.cardRef} className={[styles["self-presentation__card"], (cardDataObject.className !== undefined) &&
    styles[`${cardDataObject.className}`]].filter(Boolean).join(" ")}>
      <img className={styles["self-presentation__card-image"]} src={cardDataObject.imageSource}
      alt={cardDataObject.altTagContent} />
      <p className={styles["self-presentation__card-paragraph"]}>{cardDataObject.textContent}</p>
    </div>
  );
}

export default SelfPresentationCard