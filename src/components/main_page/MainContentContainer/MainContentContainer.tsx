import { JSX } from "react/jsx-runtime";
import MainInfo from "./MainInfoContainer/MainInfoContainer";
import SelfPresentation from "./SelfPresentationContainer/SelfPresentationContainer";
import Plans from "./PlansContainer/PlansContainer";
import styles from "./styles/MainContentContainer.module.css";

function MainContent(): JSX.Element {
  return (
    <>
      <MainInfo />
      <SelfPresentation />
      <img className={styles["scan-mc-container__big-central-image"]}
      src="../../src/components/main_page/MainContentContainer/assets/images/blue_clouds_human_sit_on_cloud_holds_circle_with_tick.png"
      alt="изображение человек сидит на облаке держит в руке кружок с галочкой" />
      <Plans />
    </>
  );
}

export default MainContent