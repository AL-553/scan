const https = require("node:https");

const backendValuesObject = require("./backendValuesStorage.js");
const { serverOptionsObject } = require("./serverCodeParts/constants/serverConstants.js");
const serverCallback = require("./serverCodeParts/serverCallback.js");

const connectionsPool = backendValuesObject.connectionsPool;
const webpackForDevClosing = backendValuesObject.webpackForDevClosing;
const connectionsPoolCloser = backendValuesObject.connectionsPoolCloser;
const serverObject = https.createServer(serverOptionsObject, serverCallback);

serverObject.on("clientError", (serverClientError, socket) => {
    console.log(`| Произошла ошибка. Ошибка в работе клиента\n${serverClientError} |`);
    if(!socket.destroyed && socket.writable) {
        socket.end("HTTP/1.1 400 Bad Request\r\nConnection: close\r\nContent-Length: 0\r\n\r\n");
    }
});
serverObject.on("error", (serverError) => {
    backendValuesObject.wasErrorBeforeSC = true;
    console.log(`| Произошла ошибка в работе сервера\n${serverError} |`);
    console.log("Завершение всех процессов...");
    if(process.env.NODE_ENV === "development") {
        webpackForDevClosing(backendValuesObject.webpackWatchingObject);
    }
    serverObject.close();
});
serverObject.on("close", async () => {
    console.log("Server has successfully stopped");
    await connectionsPoolCloser(connectionsPool).catch(() => {
        console.log("Все процессы завершены");
        process.exit(1);
    });
    console.log("Все процессы завершены");
    if(backendValuesObject.wasErrorBeforeSC) {
        process.exit(1);
    }
    process.exit(0);
});

module.exports = serverObject