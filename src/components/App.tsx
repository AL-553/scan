import { JSX } from "react/jsx-runtime";
import { useEffect } from "react";
import { Location, NavigateFunction, Route, Routes, useLocation, useNavigate } from "react-router";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { TReduxDispatch, TReduxSelector, IReduxStoreState } from "../types";
import { GSSRequestSendAction } from "@src/store/slices/signIn";
import Header from "./common/Header/Header";
import MainContent from "./main_page/MainContentContainer/MainContentContainer";
import AuthorizationContent from "./authorization_page/AuthorizationContentContainer/AuthorizationContentContainer";
import SIRModalWindow from "./common/SIRModalWindow/SIRModalWindow";
import Footer from "./common/Footer/Footer";
import styles from "./styles/App.module.css";

function App(): JSX.Element {
  const typedUseSelector: TypedUseSelectorHook<TReduxSelector> = useSelector;
  const dispatch: TReduxDispatch = useDispatch();
  const location: Location = useLocation();
  const navigate: NavigateFunction = useNavigate();
  const signInState: string = typedUseSelector((state: IReduxStoreState) => state.signIn.signInState);
  const signInExpireModalWindowState: string = typedUseSelector((state: IReduxStoreState) => state.SIRModalWindow.whatTextOpen);

  useEffect(() => {
    (async () => {
      if(location.pathname !== "/authorization") {
        await dispatch(GSSRequestSendAction(location.pathname));
      }
    })();
  }, []);
  useEffect(() => {
    if(signInState === "signed in" && location.pathname === "/authorization") {
      navigate("/");
    }
  }, [signInState]);

  return (
    <>
      <header className={styles["scan-header"]}>
        <Header />
      </header>
      <main>
        <Routes>
          <Route index element={<MainContent />}></Route>
          <Route path="/authorization" element={<AuthorizationContent />}></Route>
          <Route path="/request_data"></Route>
          <Route path="/search_results"></Route>
        </Routes>
      </main>
      <footer className={styles["scan-footer"]}>
        <Footer />
      </footer>
      {signInExpireModalWindowState === "expiration" ? (<SIRModalWindow textOption={1} />) : signInExpireModalWindowState === "deletion" && (<SIRModalWindow textOption={2} />)}
    </>
  );
}

export default App