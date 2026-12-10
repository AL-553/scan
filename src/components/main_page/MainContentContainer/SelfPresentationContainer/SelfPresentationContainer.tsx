import { JSX } from "react/jsx-runtime";
import { useRef } from "react";
import { ISPCSliderDataObject, ISPCPropObject } from "@src/types";
import SelfPresentationCard from "./SelfPresentationCard/SelfPresentationCard";
import styles from "./styles/SelfPresentationContainer.module.css";

function SelfPresentation(): JSX.Element {
  const cardsSliderDataArray: ISPCSliderDataObject[] = Array.from({ length: 6 }, (dataObject: undefined | ISPCSliderDataObject, dataObjectIndex: number) => {
    return dataObject = { cardRef: useRef(null), initialCardPosition: dataObjectIndex + 1, currentCardPosition: dataObjectIndex + 1 };
  });
  const cardDataArray: ISPCPropObject[] = [
    {
      textContent: <>Высокая и оперативная скорость<br />обработки заявки</>,
      cardRef: cardsSliderDataArray[0].cardRef,
      imageSource: "../../src/components/main_page/MainContentContainer/SelfPresentationContainer/SelfPresentationCard/assets/icons/green_stopwatch_icon.svg",
      altTagContent: "иконка секундомер"
    },
    {
      textContent: <>Огромная комплексная база<br />данных, обеспечивающая<br />объективный ответ на запрос</>,
      cardRef: cardsSliderDataArray[1].cardRef,
      imageSource: "../../src/components/main_page/MainContentContainer/SelfPresentationContainer/SelfPresentationCard/assets/icons/green_magnifying_glass_icon.svg",
      altTagContent: "иконка увеличительное стекло"
    },
    {
      textContent: <>Защита конфиденциальных сведений,<br />не подлежащих разглашению по<br />федеральному законодательству</>,
      cardRef: cardsSliderDataArray[2].cardRef,
      imageSource: "../../src/components/main_page/MainContentContainer/SelfPresentationContainer/SelfPresentationCard/assets/icons/green_lock_shield_icon.svg",
      altTagContent: "иконка щит с замком"
    },
    {
      textContent: <>Высокая и оперативная скорость<br />работы API</>,
      className: "self-presentation__card_invisible",
      cardRef: cardsSliderDataArray[3].cardRef,
      imageSource: "../../src/components/main_page/MainContentContainer/SelfPresentationContainer/SelfPresentationCard/assets/icons/green_stopwatch_icon.svg",
      altTagContent: "иконка секундомер"
    },
    {
      textContent: <>Большое количество публикаций<br />о компаниях в СМИ</>,
      cardRef: cardsSliderDataArray[4].cardRef,
      imageSource: "../../src/components/main_page/MainContentContainer/SelfPresentationContainer/SelfPresentationCard/assets/icons/green_magnifying_glass_icon.svg",
      altTagContent: "иконка увеличительное стекло"
    },
    {
      textContent: <>Конфиденциальные сведения не<br />разглашаются</>,
      cardRef: cardsSliderDataArray[5].cardRef,
      imageSource: "../../src/components/main_page/MainContentContainer/SelfPresentationContainer/SelfPresentationCard/assets/icons/green_lock_shield_icon.svg",
      altTagContent: "иконка щит с замком"
    }
  ];
  const cardsArray: JSX.Element[] = Array.from({ length: 6 }, (card: JSX.Element, cardIndex: number) => {
    return card = (<SelfPresentationCard key={cardIndex} cardDataObject={cardDataArray[cardIndex]} />);
  });
  const transformValueLeftByInitialPositionArray: number[] = [-572, -1144, -1716, -2288, -2860, -3432];
  const transformValueRightByInitialPositionArray: number[] = [2288, 1716, 1144, 572, 0, -572];

  let isAllowClickCarouselControl: boolean = true;

  const carouselLeftControlClickHandler: () => void = () => {
    if(isAllowClickCarouselControl) {
      isAllowClickCarouselControl = false;
      cardsSliderDataArray.forEach((cardDataObject: ISPCSliderDataObject) => {
        if(cardDataObject.currentCardPosition === 6) {
          let transformPxValue: number = 0;
  
          cardDataObject.cardRef.current!.style.transition = "all 0s";
          cardDataObject.cardRef.current!.style.visibility = "hidden";
          transformValueLeftByInitialPositionArray.forEach((transformValueLeft, currentValueIndex) => {
            if(cardDataObject.initialCardPosition === currentValueIndex + 1) {
              transformPxValue = transformValueLeft;
            }
          });
          cardDataObject.cardRef.current!.style.transform = `translateX(${transformPxValue}px)`;
          cardDataObject.currentCardPosition = 0;
        }
      });
      cardsSliderDataArray.forEach((cardDataObject: ISPCSliderDataObject) => {
        const eachCardTransformValue: string = window.getComputedStyle(cardDataObject.cardRef.current as Element).transform;
  
        if(cardDataObject.currentCardPosition === 0) {
          cardDataObject.cardRef.current!.style.removeProperty("transition");
          cardDataObject.cardRef.current!.style.removeProperty("visibility");
          if(cardDataObject.cardRef.current?.classList.contains("self-presentation__card_invisible")) {
            cardDataObject.cardRef.current?.classList.remove("self-presentation__card_invisible");
          }
        }
        if(eachCardTransformValue === "none") {
          cardDataObject.cardRef.current!.style.transform = "translateX(572px)";
        }
        else {
          const eachCardTransformPxValue: string = eachCardTransformValue.slice(eachCardTransformValue.indexOf("(") + 13, eachCardTransformValue.lastIndexOf(","));
  
          cardDataObject.cardRef.current!.style.transform = `translateX(${Number(eachCardTransformPxValue) + 572}px)`;
        }
        cardDataObject.currentCardPosition += 1;
        if(cardDataObject.currentCardPosition === 4) {
          setTimeout(() => {
            cardDataObject.cardRef.current?.classList.add("self-presentation__card_invisible");
          }, 500);
        }
      });
      setTimeout(() => {
        isAllowClickCarouselControl = true;
      }, 500);
    }
  }

  const carouselRightControlClickHandler: () => void = () => {
    if(isAllowClickCarouselControl) {
      isAllowClickCarouselControl = false;
      cardsSliderDataArray.forEach((cardDataObject: ISPCSliderDataObject) => {
        if(cardDataObject.currentCardPosition === 0) {
          let transformPxValue: number = 0;

          cardDataObject.cardRef.current!.style.transition = "all 0s";
          cardDataObject.cardRef.current!.style.visibility = "hidden";
          transformValueRightByInitialPositionArray.forEach((transformValueRight, currentValueIndex) => {
            if(cardDataObject.initialCardPosition === currentValueIndex + 1) {
              transformPxValue = transformValueRight;
            }
          });
          cardDataObject.cardRef.current!.style.transform = `translateX(${transformPxValue}px)`;
          setTimeout(() => {
            cardDataObject.cardRef.current!.style.removeProperty("transition");
            cardDataObject.cardRef.current!.style.removeProperty("visibility");
          }, 500);
          cardDataObject.currentCardPosition = 5;
        }
        else {
          const eachCardTransformValue: string = window.getComputedStyle(cardDataObject.cardRef.current as Element).transform;

          if(cardDataObject.currentCardPosition === 4) {
            cardDataObject.cardRef.current?.classList.remove("self-presentation__card_invisible");
          }
          if(eachCardTransformValue === "none") {
            cardDataObject.cardRef.current!.style.transform = "translateX(-572px)";
          }
          else {
            const eachCardTransformPxValue: string = eachCardTransformValue.slice(eachCardTransformValue.indexOf("(") + 13, eachCardTransformValue.lastIndexOf(","));
    
            cardDataObject.cardRef.current!.style.transform = `translateX(${Number(eachCardTransformPxValue) - 572}px)`;
          }
          cardDataObject.currentCardPosition -= 1;
          if(cardDataObject.currentCardPosition === 4) {
            cardDataObject.cardRef.current?.classList.add("self-presentation__card_invisible");
          }
        }
      });
      setTimeout(() => {
        isAllowClickCarouselControl = true;
      }, 500);
    }
  }

  return (
    <section className={styles["scan-mc-container__self-presentation-container"]}>
      <h2 className={styles["self-presentation__header"]}>ПОЧЕМУ ИМЕННО МЫ</h2>
      <div className={styles["self-presentation__carousel-container"]}>
        <div className={styles["self-presentation__carousel-left-control-container"]} onClick={carouselLeftControlClickHandler}></div>
        <div className={styles["self-presentation__carousel-controls-preloader"]}></div>
        <div className={styles["self-presentation__cards-container"]}>
          {cardsArray.map((card: JSX.Element) => card)}
        </div>
        <div className={styles["self-presentation__carousel-right-control-container"]} onClick={carouselRightControlClickHandler}></div>
      </div>
    </section>
  );
}

export default SelfPresentation