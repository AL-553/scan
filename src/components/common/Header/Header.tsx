import { JSX } from "react/jsx-runtime";
import { useEffect } from "react";
import { Location, useLocation } from "react-router";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { TReduxDispatch, TReduxSelector, IReduxStoreState, IScanApiAccountDataResponse } from "@src/types";
import { accountDataRequestSendAction, setAccountDataDisplay } from "@src/store/slices/signIn";
import HeaderMenu from "./HeaderMenu/HeaderMenu";
import AuthorizedUserRightHeaderPart from "./AuthorizedUserRightHeaderPart/AuthorizedUserRightHeaderPart";
import UnauthorizedUserRightHeaderPart from "./UnauthorizedUserRightHeaderPart/UnauthorizedUserRightHeaderPart";
import styles from "./styles/Header.module.css";

function Header(): JSX.Element {
  const typedUseSelector: TypedUseSelectorHook<TReduxSelector> = useSelector;
  const dispatch: TReduxDispatch = useDispatch();
  const location: Location = useLocation();
  const signInState: string = typedUseSelector((state: IReduxStoreState) => state.signIn.signInState);
  const accountDataDisplayState: string = typedUseSelector((state: IReduxStoreState) => state.signIn.accountDataDisplayState);

  // useEffect(() => {
  //   (async () => {
  //     if(location.pathname === "/" && signInState === "signed in" && accountDataDisplayState === "not display") {
  //       let APISentAccountData: IScanApiAccountDataResponse;

  //       try {
  //         APISentAccountData = await dispatch(accountDataRequestSendAction()).unwrap();
  //       }
  //       catch(error: unknown) {

  //       }
  //       if(APISentAccountData!) {
  //         localStorage.setItem("accountData", JSON.stringify(APISentAccountData));
  //         dispatch(setAccountDataDisplay());
  //       }
  //     }
  //   })();
  // }, [location.pathname]);

  return (
    <>
      <div className={styles["scan-header__logo-menu-container"]}>
        <img className={styles["scan-header__logo"]} src="../../src/components/common/Header/assets/icons/green_scan_logo.svg" alt="иконка зелёный логотип компании скан" />
        <HeaderMenu />
      </div>
      {location.pathname !== "/authorization" && (signInState === "signed in" ? (<AuthorizedUserRightHeaderPart />) : (<UnauthorizedUserRightHeaderPart />))}
    </>
  );
}

export default Header 