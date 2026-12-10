import { JSX } from "react/jsx-runtime";
import { RefObject } from "react";
import { PayloadAction, SerializedError } from "@reduxjs/toolkit";
import { reduxStore } from "./scripts/appRender.js";

interface ISignInThunkPCArgument {
    loginValue: string,
    passwordValue: string
}

type TReduxDispatch = typeof reduxStore.dispatch;
type TReduxSelector = ReturnType<typeof reduxStore.getState>;
type TSIRRejectedActionObject = PayloadAction<unknown, string, {
    arg: ISignInThunkPCArgument;
    requestId: string;
    requestStatus: "rejected";
    aborted: boolean;
    condition: boolean;
} & ({ rejectedWithValue: true; } | ({ rejectedWithValue: false; } & {})), SerializedError>;
type TGSSRFulfilledAction = PayloadAction<any, string, {
    arg: string;
    requestId: string;
    requestStatus: "fulfilled";
}, never>;

interface ISPCPropObject {
    textContent: JSX.Element,
    className?: string,
    cardRef: RefObject<HTMLDivElement | null>,
    imageSource: string,
    altTagContent: string
}
interface ISelfPresentationCardProps {
    cardDataObject: ISPCPropObject
}
interface IPlanCardHeaderData {
    headerClassName: string,
    headerCCClassName: string,
    textHeaderClassName: string,
    textHeaderTextContent: string,
    DPClassName: string,
    DPTextContent: string,
    imageClassName: string
    imageSource: string,
    altTagContent: string
}
interface IPlanCardBodyData {
    DPSClassName: string,
    DPSTextContent: string,
    MPSTextContent: string,
    OPPTextContent?: string,
    firstOLITextContent: string,
    secondOLITextContent: string,
    thirdOLITextContent: string
}
interface IPCPropObject {
    cardClassName: string,
    cardHeaderData: IPlanCardHeaderData,
    cardBodyData: IPlanCardBodyData
}
interface IPlanCardProps {
    cardDataObject: IPCPropObject
}
interface IMainPageLinkSliceState {
    isLinkDisplay: boolean
}
interface ISignInInputsSliceState {
    isLoginValid: boolean,
    isPasswordValid: boolean
}
interface IPasswordInputSliceState {
    passwordInputType: string,
    isEyeIconVisible: boolean
}
interface ISignInSliceState {
    signInState: string,
    accountDataDisplayState: string
}
interface ISIRModalWindowSliceState {
    whatTextOpen: string
}
interface ILocalStorageSignInRemovalSliceState {
    wasRemoval: boolean
}
interface ILoaderAnimationSliceState {
    isAnimationPlaying: boolean
}
interface ISignInInputsWRVSliceState {
    isLoginInputWrongValue: boolean,
    isPasswordInputWrongValue: boolean
}
interface ISignInInputsVSSliceState {
    loginInputValue: string,
    passwordInputValue: string
}
interface IReduxStoreState {
    mainPageLink: IMainPageLinkSliceState,
    signInInputs: ISignInInputsSliceState,
    passwordInput: IPasswordInputSliceState,
    signIn: ISignInSliceState
    SIRModalWindow: ISIRModalWindowSliceState,
    localStorageSignInRemoval: ILocalStorageSignInRemovalSliceState,
    loaderAnimation: ILoaderAnimationSliceState,
    signInInputsWRV: ISignInInputsWRVSliceState,
    signInInputsValueSaving: ISignInInputsVSSliceState
}
interface IScanApiAccountDataResponseEventFilters {
    usedCompanyCount: number,
    companyLimit: number
}
interface IScanApiAccountDataResponse {
    eventFiltersInfo: IScanApiAccountDataResponseEventFilters
}
interface ISignInInitialState {
    signInState: string,
    accountDataDisplayState: string
}
interface IResetSISPropertyAction {
    payload: string,
    type: string
}
interface IFormInputsContextObject {
    loginInputRefValue: RefObject<HTMLInputElement | null>,
    passwordInputRefValue: RefObject<HTMLInputElement | null>
}
interface ISPCSliderDataObject {
    cardRef: RefObject<HTMLDivElement | null>,
    initialCardPosition: number,
    currentCardPosition: number
}

export {
    TReduxDispatch,
    TReduxSelector,
    TSIRRejectedActionObject,
    TGSSRFulfilledAction,
    ISelfPresentationCardProps,
    ISPCSliderDataObject,
    IPlanCardProps,
    ISignInInputsSliceState,
    ISignInSliceState,
    IReduxStoreState,
    IScanApiAccountDataResponse,
    ISignInThunkPCArgument,
    ISignInInitialState,
    IResetSISPropertyAction,
    IFormInputsContextObject,
    ISPCPropObject,
    IPCPropObject
}