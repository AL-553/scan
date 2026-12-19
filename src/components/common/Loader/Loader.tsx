import { JSX } from "react/jsx-runtime";
import { useEffect } from "react";
import { Location, useLocation } from "react-router";
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import { TReduxDispatch, TReduxSelector, IReduxStoreState } from "@src/types";
import { setLoaderAnimationPlay, resetLoaderAnimationState } from "@src/store/slices/loaderAnimation.js";
import styles from "./styles/Loader.module.css";

function Loader({ loaderPosition }: { loaderPosition: string } ): JSX.Element {
  const typedUseSelector: TypedUseSelectorHook<TReduxSelector> = useSelector;
  const dispatch: TReduxDispatch = useDispatch();
  const location: Location = useLocation();
  const isLoaderAnimationPlayingState: boolean = typedUseSelector((state: IReduxStoreState) => state.loaderAnimation.isAnimationPlaying);
  const signInState: string = typedUseSelector((state: IReduxStoreState) => state.signIn.signInState);
  const accountDataDisplayState: string = typedUseSelector((state: IReduxStoreState) => state.signIn.accountDataDisplayState);
  const spansArray: JSX.Element[] = Array.from({ length: 8 }, (value: JSX.Element, index: number) => {
    return value = (<span key={index} className={loaderPosition === "authorization form" ? styles["scan-loader__circle-container_big"] :
    styles["scan-loader__circle-container_small"]}></span>);
  });

  useEffect(() => {
    if(!isLoaderAnimationPlayingState) {
      dispatch(setLoaderAnimationPlay());
    }
  }, []);
  useEffect(() => {
    if(location.pathname === "/" && signInState === "signed in" && accountDataDisplayState === "not display") {
      dispatch(resetLoaderAnimationState());
    }
  }, [location.pathname]);
  useEffect(() => {
    if(accountDataDisplayState === "display" || accountDataDisplayState === "account data receiving error occured") {
      dispatch(resetLoaderAnimationState());
    }
  }, [accountDataDisplayState]);
  useEffect(() => {
    if(signInState === "not signed in (responseData = \"401\")" || signInState === "not signed in (wrong login)" || signInState === "not signed in (wrong password)" ||
    signInState === "signing in error occured" || signInState === "sign in state receiving error occured") {
      dispatch(resetLoaderAnimationState());
    }
  }, [signInState]);

  return (
    <div className={[styles["scan-loader"], loaderPosition === "authorization form" ? styles["scan-loader_authorization"] : styles["scan-loader_header"],
    isLoaderAnimationPlayingState && (styles["scan-loader_animation-playing"])].filter(Boolean).join(" ")}>
      {spansArray.map((span: JSX.Element) => span)}
    </div>
  );
}

export default Loader