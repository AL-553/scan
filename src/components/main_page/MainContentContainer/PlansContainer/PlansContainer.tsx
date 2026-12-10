import { JSX } from "react/jsx-runtime";
import { IPCPropObject } from "@src/types";
import PlanCard from "./PlanCard/PlanCard";
import styles from "./styles/PlansContainer.module.css";

function Plans(): JSX.Element {
  const planCardDataArray: IPCPropObject[] = [
    {
      cardClassName: "plans-container__first-card",
      cardHeaderData: {
        headerClassName: "plan-card__first-card-header",
        headerCCClassName: "plan-card__first-card-header-text-container",
        textHeaderClassName: "plan-card__first-second-card-text-header",
        textHeaderTextContent: "Beginner",
        DPClassName: "plan-card__first-second-card-description-paragraph",
        DPTextContent: "Для небольшого исследования",
        imageClassName: "plan-card__bulb-icon",
        imageSource: "../../src/components/main_page/MainContentContainer/PlansContainer/PlanCard/assets/icons/yellow_bulb_icon.svg",
        altTagContent: "иконка жёлтая лампочка"
      },
      cardBodyData: {
        DPSClassName: "plan-card__first-second-card-main-price-span",
        DPSTextContent: "799 ₽",
        MPSTextContent: "1 200 ₽",
        OPPTextContent: "или 150 ₽/мес. при рассрочке на 24 мес.",
        firstOLITextContent: "Безлимитная история запросов",
        secondOLITextContent: "Безопасная сделка",
        thirdOLITextContent: "Поддержка 24/7"
      }
    },
    {
      cardClassName: "plans-container__second-card",
      cardHeaderData: {
        headerClassName: "plan-card__second-card-header",
        headerCCClassName: "plan-card__second-card-header-text-container",
        textHeaderClassName: "plan-card__first-second-card-text-header",
        textHeaderTextContent: "Pro",
        DPClassName: "plan-card__first-second-card-description-paragraph",
        DPTextContent: "Для HR и фрилансеров",
        imageClassName: "plan-card__target-icon",
        imageSource: "../../src/components/main_page/MainContentContainer/PlansContainer/PlanCard/assets/icons/red_white_target_with_arrow_icon.svg",
        altTagContent: "иконка красно белая мишень стрела"
      },
      cardBodyData: {
        DPSClassName: "plan-card__first-second-card-main-price-span",
        DPSTextContent: "1 299 ₽",
        MPSTextContent: "2 600 ₽",
        OPPTextContent: "или 279 ₽/мес. при рассрочке на 24 мес.",
        firstOLITextContent: "Все пункты тарифа Beginner",
        secondOLITextContent: "Экспорт истории",
        thirdOLITextContent: "Рекомендации по приоритетам"
      }
    },
    {
      cardClassName: "plans-container__third-card",
      cardHeaderData: {
        headerClassName: "plan-card__third-card-header",
        headerCCClassName: "plan-card__third-card-header-text-container",
        textHeaderClassName: "plan-card__third-card-text-header",
        textHeaderTextContent: "Business",
        DPClassName: "plan-card__third-card-description-paragraph",
        DPTextContent: "Для корпоративных клиентов",
        imageClassName: "plan-card__laptop-icon",
        imageSource: "../../src/components/main_page/MainContentContainer/PlansContainer/PlanCard/assets/icons/grey_laptop_icon.svg",
        altTagContent: "иконка серый ноутбук"
      },
      cardBodyData: {
        DPSClassName: "plan-card__third-card-main-price-span",
        DPSTextContent: "2 379 ₽",
        MPSTextContent: "3 700 ₽",
        firstOLITextContent: "Все пункты тарифа Pro",
        secondOLITextContent: "Безлимитное количество запросов",
        thirdOLITextContent: "Приоритетная поддержка"
      }
    }
  ];

  return (
    <section className={styles["scan-mc-container__plans-container"]}>
      <h2 className={styles["plans-container__header"]}>НАШИ ТАРИФЫ</h2>
      <div className={styles["plans-container__cards-container"]}>
        <PlanCard cardDataObject={planCardDataArray[0]} />
        <PlanCard cardDataObject={planCardDataArray[1]} />
        <PlanCard cardDataObject={planCardDataArray[2]} />
      </div>
    </section>
  );
}

export default Plans