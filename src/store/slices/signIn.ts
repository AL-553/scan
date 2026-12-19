import { ActionReducerMapBuilder, AsyncThunk, AsyncThunkConfig, createAsyncThunk, createSlice, GetThunkAPI, Reducer } from "@reduxjs/toolkit";
import {
    IResetSISPropertyAction,
    IScanApiAccountDataResponse,
    ISignInSliceState,
    ISignInThunkPCArgument,
    TGSSRFulfilledAction,
    TSIRRejectedActionObject
} from "../../types";

const signInRequestSendAction: AsyncThunk<any, ISignInThunkPCArgument, AsyncThunkConfig> = createAsyncThunk("SIGN_IN_ACTION", async (credentials: ISignInThunkPCArgument,
thunkAPI: GetThunkAPI<AsyncThunkConfig>) => {
    let serverResponse: Response;

    try {
        serverResponse = await fetch(`${window.location.protocol}//${window.location.host}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                login: credentials.loginValue,
                password: credentials.passwordValue
            }),
            signal: AbortSignal.timeout(30000)
        });
    }
    catch(SIRequestError: unknown) {
        if(SIRequestError instanceof Error) {
            if(SIRequestError.name === "TimeoutError") {
                console.log(`| Произошла ошибка. Ошибка внутри "signInRequestSendAction". Fetch-запрос "${window.location.protocol}//${window.location.host}/login"` +
                " выполнен неуспешно (превышено время ожидания ответа сервера) |");
            }
            else {
                const outputErrorMessage = !SIRequestError.message.includes("signInRequestSendAction") ? "| Произошла ошибка. Ошибка внутри" +
                ` "signInRequestSendAction"\n${SIRequestError} |` : `| ${SIRequestError} |`;

                console.log(outputErrorMessage);
            }
        }
        else {
            console.log("| Произошла ошибка. Ошибка внутри \"signInRequestSendAction\". Значение переменной SIRequestError не является значением класса Error" +
            `\n${SIRequestError} |`);
        }

        return Promise.reject();
    }
    if(serverResponse) {
        if(serverResponse.ok && serverResponse.status === 200) {
            return Promise.resolve();
        }
        else {
            let responseData: string;

            try {
                responseData = await serverResponse.text();
            }
            catch(transformationError: unknown) {
                if(transformationError instanceof Error) {
                    console.log("| Произошла ошибка. Ошибка внутри \"signInRequestSendAction\". Не получилось преобразовать serverResponse в текстовый формат" +
                    `\n${transformationError}|`);
                }
                else {
                    console.log("| Произошла ошибка. Ошибка внутри \"signInRequestSendAction\". Значение переменной transformationError не является значением класса" +
                    ` Error\n${transformationError} |`);
                }
            }
            if(responseData!) {
                if(responseData === "401") {
                    console.log("| Произошла ошибка. Ошибка внутри \"signInRequestSendAction\". Fetch-запрос" +
                    ` "${window.location.protocol}//${window.location.host}/login" выполнен неуспешно (serverResponse.status равно 502, responseData равно "401"). Был` +
                    " введён неверный логин или неверный пароль |");

                    return thunkAPI.rejectWithValue(401);
                }
                else if(responseData === "wrong login") {
                    console.log("| Произошла ошибка. Ошибка внутри \"signInRequestSendAction\". Fetch-запрос" +
                    ` "${window.location.protocol}//${window.location.host}/login" выполнен неуспешно (serverResponse.status равно 400). Был введён неверный логин |`);

                    return thunkAPI.rejectWithValue("wrong login");
                }
                else if(responseData === "wrong password") {
                    console.log("| Произошла ошибка. Ошибка внутри \"signInRequestSendAction\". Fetch-запрос" +
                    ` "${window.location.protocol}//${window.location.host}/login" выполнен неуспешно (serverResponse.status равно 400). Был введён неверный пароль |`);

                    return thunkAPI.rejectWithValue("wrong password");
                }
            }
            else {
                console.log(`| Произошла ошибка. Ошибка внутри "signInRequestSendAction". Fetch-запрос "${window.location.protocol}//${window.location.host}/login"` +
                " выполнен неуспешно (serverResponse.status не равно 200) |");
            }

            return Promise.reject();
        }
    }
});
const accountDataRequestSendAction: AsyncThunk<any, void, AsyncThunkConfig> = createAsyncThunk("GET_USER_DATA_ACTION", async () => {
    const storageSignInDataValue: string | null = localStorage.getItem("signInData");

    let responseData: IScanApiAccountDataResponse;

    if(typeof storageSignInDataValue !== "object") {
        try {
            const scanApiResponse: Response = await fetch("https://gateway.scan-interfax.ru/api/v1/account/info", {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${JSON.parse(storageSignInDataValue).accessToken}`,
                    "Content-Type": "application/json", // попробовать убрать при переписывании accountDataRequestSendAction
                    "Accept": "application/json"
                }
            });

            if(scanApiResponse.ok && scanApiResponse.status === 200) {
                responseData = await scanApiResponse.json();
            }
            else {
                throw new Error("| Произошла ошибка. Ошибка внутри \"accountDataRequestSendAction\". Fetch-запрос \"https://gateway.scan-interfax.ru/api/v1/account/info\"" +
                " выполнен неуспешно (scanApiResponse.status не равно 200) |");
            }
        }
        catch(error: unknown) {
            if(error instanceof Error) {
                const outputErrorMessage = !error.message.includes("accountDataRequestSendAction") ? "| Произошла ошибка. Ошибка внутри \"accountDataRequestSendAction\"" +
                `\n${error} |` : `| ${error} |`;

                console.log(outputErrorMessage);
            }
            else {
                console.log(`| Произошла ошибка. Ошибка внутри "accountDataRequestSendAction". Значение переменной error не является значением класса Error\n${error} |`);
            }

            return Promise.reject();
        }
        if(responseData) {
            if(typeof responseData === "object" && !Array.isArray(responseData)) {
                if(Object.hasOwn(responseData, "eventFiltersInfo")) {
                    return Promise.resolve(responseData);
                }
                else {
                    console.log("| Произошла ошибка. Ошибка внутри \"accountDataRequestSendAction\". responseData не имеет необходимого свойства |");
                    return Promise.reject();
                }
            }
            else {
                console.log("| Произошла ошибка. Ошибка внутри \"accountDataRequestSendAction\". responseData не является объектом |");
                return Promise.reject();
            }
        }
    }
    else {
        console.log("| Произошла ошибка. Ошибка внутри \"accountDataRequestSendAction\". storageSignInDataValue имеет значение null |");
        return Promise.reject();
    }
});
const GSSRequestSendAction: AsyncThunk<any, string, AsyncThunkConfig> = createAsyncThunk("GET_SIGN_IN_STATE_ACTION", async (currentLocation: string) => {
    let serverResponse: Response;

    try {
        serverResponse = await fetch(`${window.location.protocol}//${window.location.host}/get_sign_in_state`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(currentLocation),
            signal: AbortSignal.timeout(30000)
        });
    }
    catch(GSSRequestError: unknown) {
        if(GSSRequestError instanceof Error) {
            if(GSSRequestError.name === "TimeoutError") {
                console.log(`| Произошла ошибка. Ошибка внутри "GSSRequestSendAction". Fetch-запрос "${window.location.protocol}//${window.location.host}/get_sign_in_state"` +
                " выполнен неуспешно (превышено время ожидания ответа сервера) |");
            }
            else {
                const outputErrorMessage = !GSSRequestError.message.includes("GSSRequestSendAction") ? "| Произошла ошибка. Ошибка внутри \"GSSRequestSendAction\"" +
                `\n${GSSRequestError} |` : `| ${GSSRequestError} |`;

                console.log(outputErrorMessage);
            }
        }
        else {
            console.log("| Произошла ошибка. Ошибка внутри \"GSSRequestSendAction\". Значение переменной GSSRequestError не является значением класса Error" +
            `\n${GSSRequestError} |`);
        }

        return Promise.reject();
    }
    if(serverResponse) {
        if(serverResponse.ok && serverResponse.status === 200) {
            let responseData: string;

            try {
                responseData = await serverResponse.text();
            }
            catch(transformationError: unknown) {
                if(transformationError instanceof Error) {
                    console.log("| Произошла ошибка. Ошибка внутри \"GSSRequestSendAction\". Не получилось преобразовать serverResponse в текстовый формат" +
                    `\n${transformationError}|`);

                    return Promise.reject();
                }
                else {
                    console.log("| Произошла ошибка. Ошибка внутри \"GSSRequestSendAction\". Значение переменной transformationError не является значением класса" +
                    ` Error\n${transformationError} |`);

                    return Promise.reject();
                }
            }
            if(responseData!) {
                if(responseData === "signed in") {
                    return Promise.resolve(true);
                }
                else if(responseData === "not signed in") {
                    return Promise.resolve(false);
                }
            }
        }
    }
});
// const initialState: ISignInSliceState = {
//     signInState: "not signed in",
//     accountDataDisplayState: "not display"
// };
// const signInSlice = createSlice({
//     name: "signIn",
//     initialState,
//     reducers: {
//         setSignInCompleted(state) {
//             state.signInState = "signed in";
//         },
//         setAccountDataDisplay(state) {
//             state.accountDataDisplayState = "display";
//         },
//         resetSignInStateProperty(state, action: IResetSISPropertyAction) {
//             const stateProperty: string = action.payload;

//             state[stateProperty] = initialState[stateProperty];
//         }
//     },
//     extraReducers: (builder: ActionReducerMapBuilder<ISignInSliceState>) => {
//         builder.addCase(signInRequestSendAction.pending, (state) => {
//             state.signInState = "waiting to sign in";
//         }).addCase(signInRequestSendAction.rejected, (state, action: TSIRRejectedActionObject) => {
//             if(action.payload === 401) {
//                 state.signInState = `not signed in (responseData = "${action.payload}")`;
//             }
//             else if(action.payload === "wrong login" || action.payload === "wrong password") {
//                 state.signInState = `not signed in (${action.payload})`;
//             }
//             else {
//                 state.signInState = "signing in error occured";
//             }
//         }).addCase(signInRequestSendAction.fulfilled, (state) => {
//             state.signInState = "signed in";
//         }).addCase(accountDataRequestSendAction.pending, (state) => {
//             state.accountDataDisplayState = "waiting to get account data";
//         }).addCase(accountDataRequestSendAction.rejected, (state) => {
//             state.accountDataDisplayState = "account data receiving error occured";
//         }).addCase(accountDataRequestSendAction.fulfilled, (state) => {
//             state.accountDataDisplayState = "display";
//         }).addCase(GSSRequestSendAction.pending, (state) => {
//             state.signInState = "waiting to get sign in state data";
//         }).addCase(GSSRequestSendAction.rejected, (state) => {
//             state.signInState = "sign in state receiving error occured";
//         }).addCase(GSSRequestSendAction.fulfilled, (state, action: TGSSRFulfilledAction) => {
//             if(action.payload) {
//                 state.signInState = "signed in";
//             }
//             else {
//                 state.signInState = "not signed in";
//             }
//         }).addDefaultCase((state) => state);
//     }
// });
// const { setSignInCompleted, setAccountDataDisplay, resetSignInStateProperty } = signInSlice.actions;
// const signInReducer: Reducer<ISignInSliceState> = signInSlice.reducer;

// export { signInRequestSendAction, setSignInCompleted, accountDataRequestSendAction, setAccountDataDisplay, GSSRequestSendAction, resetSignInStateProperty };
// export default signInReducer