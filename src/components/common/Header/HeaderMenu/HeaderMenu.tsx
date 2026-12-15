import { JSX } from "react/jsx-runtime";
import { useEffect } from "react";
import { Link } from "react-router";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { TReduxDispatch, TReduxSelector, IReduxStoreState } from "@src/types";
import { mainPageLinkDisplay, resetMainPageLinkState } from "@src/store/slices/mainPageLink.js";
import styles from "./styles/HeaderMenu.module.css";

function HeaderMenu(): JSX.Element {
  const typedUseSelector: TypedUseSelectorHook<TReduxSelector> = useSelector;
  const dispatch: TReduxDispatch = useDispatch();
  const mainPageLinkDisplayState: boolean = typedUseSelector((state: IReduxStoreState) => state.mainPageLink.isLinkDisplay);

  useEffect(() => {
    if(location.pathname === "/authorization" || location.pathname === "/request_data" || location.pathname === "/search_results") {
      if(!mainPageLinkDisplayState) {
        dispatch(mainPageLinkDisplay());
      }
    }
    else {
      if(mainPageLinkDisplayState) {
        dispatch(resetMainPageLinkState());
      }
    }
  }, [location.pathname]);

  return (
    <nav className={styles["scan-header__menu-container"]}>
      <ul className={styles["scan-header__menu-links-container"]}>
        <li>{mainPageLinkDisplayState ? (<Link className={styles["scan-header__main-page-go-anchor_link-display"]} to="/">Главная</Link>) : (<a>Главная</a>)}</li>
        <li><a>Тарифы</a></li>
        <li><a>FAQ</a></li>
      </ul>
    </nav>
  );
}

export default HeaderMenu