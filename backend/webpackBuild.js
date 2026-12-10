const webpack = require("../node_modules/webpack");
const webpackDevConfig = require("./webpack_config/webpack.dev.js");
const webpackProductionConfig = require("./webpack_config/webpack.production.js");
const backendValuesObject = require("./backendValuesStorage.js");

let WCProductionObject, isFirstBuildCompleted, WBPromiseResolver, WBPromiseRejecter;

function webpackForProductionClosing() {
    WCProductionObject.close((closingError) => {
        if(closingError) {
            console.log(`| Произошла ошибка. Ошибка при завершении процесса сборки webpack'а. Не получилось завершить этот процесс\n${closingError} |`);
            WBPromiseRejecter("wasClosingError");
        }
        else {
            WBPromiseResolver();
        }
    });
}
function webpackCallbackExiter() {
    if(process.env.NODE_ENV === "development") {
        WBPromiseResolver();
    }
    else if(process.env.NODE_ENV === "production") {
        webpackForProductionClosing();
    }
}
function webpackProcessCallback() {
    return (compilationError, statsObject) => {
        const info = statsObject.toJson();

        let isSomethingWrong;

        if(compilationError) {
            if(process.env.NODE_ENV === "development") {
                if(!backendValuesObject.wasWebpackError) {
                    backendValuesObject.wasWebpackError = true;
                }
                if(!isFirstBuildCompleted) {
                    isFirstBuildCompleted = true;
                }
            }
            console.log(`| Произошла ошибка. Ошибка во время процесса компиляции webpack'а\n${compilationError} |`);
            if(compilationError.details) {
                console.log(compilationError.details);
            }
            webpackCallbackExiter();
        }
        if(statsObject.hasErrors()) {
            if(process.env.NODE_ENV === "development") {
                if(!backendValuesObject.wasWebpackError) {
                    backendValuesObject.wasWebpackError = true;
                }
                if(!isFirstBuildCompleted) {
                    isFirstBuildCompleted = true;
                }
            }
            isSomethingWrong = true;
            console.log(info.errors);
            console.log("Webpack building completed with error(s)");
            webpackCallbackExiter();
        }
        if(statsObject.hasWarnings()) {
            if(process.env.NODE_ENV === "development") {
                if(!isFirstBuildCompleted) {
                    isFirstBuildCompleted = true;
                }
            }
            isSomethingWrong = true;
            console.warn(info.warnings);
            console.log("Webpack building completed with warning(s)");
            webpackCallbackExiter();
        }
        if(!isSomethingWrong) {
            if(process.env.NODE_ENV === "development") {
                if(!isFirstBuildCompleted) {
                    isFirstBuildCompleted = true;
                    console.log("Webpack building completed successfully");
                    WBPromiseResolver();
                }
                else {
                    console.log("Webpack building completed successfully");
                    if(!backendValuesObject.wasPRMessageAppeared) {
                        console.log("Проект готов к разработке");
                        backendValuesObject.wasPRMessageAppeared = true;
                    }
                }
            }
            else if(process.env.NODE_ENV === "production") {
                console.log("Webpack building completed successfully");
                webpackForProductionClosing();
            }
        }
    };
}
function webpackBuilder() {
    console.log("Выполняется сборка файлов webpack'ом...");

    return new Promise((resolve, reject) => {
        WBPromiseResolver = resolve;
        WBPromiseRejecter = reject;
        if(process.env.NODE_ENV === "development") {
            const WCDevObject = webpack(webpackDevConfig);
            backendValuesObject.webpackWatchingObject = WCDevObject.watch({ ignored: /node_modules/ }, webpackProcessCallback());
        }
        else if(process.env.NODE_ENV === "production") {
            WCProductionObject = webpack(webpackProductionConfig);
            WCProductionObject.run(webpackProcessCallback());
        }
    });
}

module.exports = webpackBuilder