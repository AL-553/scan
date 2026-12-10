const webpackBuilder = require("./backend/webpackBuild.js");
const databaseConnecter = require("./backend/databaseConnection.js");
const serverObject = require("./backend/server.js");
const backendValuesObject = require("./backend/backendValuesStorage.js");

const webpackForDevClosing = backendValuesObject.webpackForDevClosing;
const connectionsPoolCloser = backendValuesObject.connectionsPoolCloser;

let isServerListening;

function withTimeoutProcessesFinisher() {
    console.log("Завершение всех процессов...");
    setTimeout(() => {
        console.log("Все процессы завершены");
        process.exit(1);
    }, 3000);
}

process.on("SIGINT", async () => {
    let isBackendFinishError, isNeedCloseServer;

    console.log("Завершение всех процессов...");
    if(backendValuesObject.webpackWatchingObject && backendValuesObject.connectionsPool && isServerListening) {
        const webpackClosingResult = webpackForDevClosing(backendValuesObject.webpackWatchingObject);

        isNeedCloseServer = true;
        if(webpackClosingResult) {
            backendValuesObject.wasErrorBeforeSC = true;
        }
        serverObject.close();
        serverObject.closeAllConnections();
    }
    else if(backendValuesObject.webpackWatchingObject && backendValuesObject.connectionsPool) {
        const webpackClosingResult = webpackForDevClosing(backendValuesObject.webpackWatchingObject);

        await connectionsPoolCloser(backendValuesObject.connectionsPool).catch(() => isBackendFinishError = true);
        if(webpackClosingResult) {
            isBackendFinishError = true;
        }
    }
    else if(backendValuesObject.connectionsPool && isServerListening) {
        isNeedCloseServer = true;
        serverObject.close();
        serverObject.closeAllConnections();
    }
    else if(backendValuesObject.webpackWatchingObject) {
        const webpackClosingResult = webpackForDevClosing(backendValuesObject.webpackWatchingObject);

        if(webpackClosingResult) {
            isBackendFinishError = true;
        }
    }
    if(!isNeedCloseServer) {
        console.log("Все процессы завершены");
        if(isBackendFinishError) {
            process.exit(1);
        }
        process.exit(0);
    }
});
(async () => {
    if(process.env.NODE_ENV === "development") {
        console.log("Подготовка проекта к разработке...");
    }
    else if(process.env.NODE_ENV === "production") {
        console.log("Подготовка к тестированию сайта в production-среде...");
    }

    await webpackBuilder().then(async () => {
        await databaseConnecter().then(() => {
            serverObject.listen(process.env.SERVER_PORT || 3000, process.env.SERVER_HOST || "127.0.0.1", () => {
                isServerListening = true;
                if(process.env.NODE_ENV === "development") {
                    console.log("Server has successfully started at https://localhost:3000/");
                    if(!backendValuesObject.wasWebpackError) {
                        console.log("Проект готов к разработке");
                        backendValuesObject.wasPRMessageAppeared = true;
                    }
                }
                else if(process.env.NODE_ENV === "production") {
                    console.log("Server has successfully started");
                    console.log("Сайт запущен в тестовой production-среде");
                }
            });
        }).catch(async () => {
            console.log("Завершение всех процессов...");
            if(process.env.NODE_ENV === "development") {
                webpackForDevClosing(backendValuesObject.webpackWatchingObject);
            }
            await connectionsPoolCloser(backendValuesObject.connectionsPool);
            console.log("Все процессы завершены");
            process.exit(1);
        });
    }).catch((webpackBuilderError) => {
        if(process.env.NODE_ENV === "development") {
            console.log("| Произошла ошибка. Ошибка при запуске сборки |");
            withTimeoutProcessesFinisher();
        }
        else if(process.env.NODE_ENV === "production") {
            if(webpackBuilderError && webpackBuilderError === "wasClosingError") {
                withTimeoutProcessesFinisher();
            }
            else {
                console.log("| Произошла ошибка. Ошибка при запуске сборки |");
                withTimeoutProcessesFinisher();
            }
        }
    });
})()