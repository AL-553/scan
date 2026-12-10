import { resetSignInStateProperty } from "../store/slices/signIn";
import { openSIRModalWindowDeletion } from "../store/slices/SIRModalWindow.js";
import { handledLocalStorageSignInRemoval } from "../store/slices/localStorageSignInRemoval.js";
import { changeSignInLinkDisplayStateDisplay, changeSignInLinkDisplayStateUnavailable } from "../store/slices/signInButtonLink.js";

function signInStateResetter(locationHookObject, navigateHookFunction, dispatchHookFunction) {
    dispatchHookFunction(resetSignInStateProperty("signInState"));
    dispatchHookFunction(resetSignInStateProperty("accountDataDisplayState"));
    localStorage.removeItem("accountData");
    if(locationHookObject.pathname === "/request_data" || locationHookObject.pathname === "/search_results") {
        navigateHookFunction("/");
    }
    dispatchHookFunction(handledLocalStorageSignInRemoval(false));
    dispatchHookFunction(openSIRModalWindowDeletion("deletion"));
}
async function serverSignInResetter(abortSignalTimeoutDelay) {
    let serverResponse;

    try {
        serverResponse = await fetch("https://localhost:3000/reset-sign-in", { method: "POST", signal: AbortSignal.timeout(abortSignalTimeoutDelay) });
    }
    catch(SRErrorAboutRSIRequest) {
        if(SRErrorAboutRSIRequest.name === "TimeoutError") {
            console.log("| Произошла ошибка. Ошибка внутри \"signInAccountDataClearingHandler\". Fetch-запрос \"reset-sign-in\" выполнен неуспешно (превышено время" +
            " ожидания ответа сервера) |");
        }
        else {
            console.log(`| Произошла ошибка. Ошибка внутри "signInAccountDataClearingHandler"\n${SRErrorAboutRSIRequest} |`);
        }
        return Promise.reject();
    }
    if(serverResponse) {
        if(serverResponse.ok && serverResponse.status === 200) {
            return Promise.resolve();
        }
    }
}
function repeatedSignInResetterWrapper(dispatchHookFunction) {
    (function repeatedServerSignInResetter() {
        setTimeout(() => {
            serverSignInResetter(15000).then(() => {
                /* написать закрытие появляющегося информационного окна и оповещение о доступности /authorization */
                localStorage.removeItem("serverSignInResettingErrorIndicator");
                dispatchHookFunction(changeSignInLinkDisplayStateDisplay(true));
            })
            .catch(() => repeatedServerSignInResetter());
        }, 75000);
    })();
}
function signInDataClearingHandler(locationHookObject, navigateHookFunction, dispatchHookFunction) {
    serverSignInResetter(5000).catch(() => {
        localStorage.setItem("serverSignInResettingErrorIndicator", JSON.stringify({ wasError: true }));
        dispatchHookFunction(changeSignInLinkDisplayStateUnavailable("unavailable"));
        repeatedSignInResetterWrapper(dispatchHookFunction);
    }).finally(() => signInStateResetter(locationHookObject, navigateHookFunction, dispatchHookFunction));
}

export default signInDataClearingHandler