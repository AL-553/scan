const mysql = require("mysql2/promise");
const http = require("node:http");
const https = require("node:https");
const fs = require("node:fs");
const path = require("node:path");

const permittedFilesPathsArray = [
    "/src/assets/icons",
    "/src/assets/fonts/Inter",
    "/src/assets/fonts/Ferry",
    "/src/components/authorization_page/AuthorizationContentContainer/assets/images",
    "/src/components/authorization_page/AuthorizationForm/assets/icons",
    "/src/components/authorization_page/FormInputsContainer/assets/icons",
    "/src/components/authorization_page/FormFooter/assets/icons",
    "/src/components/common/Footer/assets/icons",
    "/src/components/common/Header/assets/icons",
    "/src/components/common/UserPersonalDataContainer/assets/images",
    "/src/components/common/Loader/assets/icons",
    "/src/components/main_page/MainContentContainer/assets/images",
    "/src/components/main_page/MainInfoContainer/assets/images",
    "/src/components/main_page/PlanInfoContainer/assets/icons",
    "/src/components/main_page/SelfPresentationCard/assets/icons",
    "/src/components/main_page/SelfPresentationContainer/assets/icons",
    "/src/components/main_page/SignInResetModalWindow/assets/icons",
    "/build/scripts",
    "/scripts",
    "/build/styles",
    "/styles"
];
const permittedFilesNamesArray = [
    "favicon_magnifying_glass_grey_circle.ico",
    "green_scan_logo.svg",
    "grey_left_arrow.svg",
    "green_left_arrow.svg",
    "grey_right_arrow.svg",
    "green_right_arrow.svg",
    "green_stopwatch_icon.svg",
    "green_magnifying_glass_icon.svg",
    "green_lock_shield_icon.svg",
    "yellow_bulb_icon.svg",
    "green_tick.svg",
    "red_white_target_with_arrow_icon.svg",
    "grey_laptop_icon.svg",
    "white_scan_logo.svg",
    "lock_icon.svg",
    "eye_icon.svg",
    "crossed_out_eye_icon.svg",
    "google_logo.svg",
    "facebook_logo.svg",
    "yandex_logo.svg",
    "grey_empty_circle_big.svg",
    "grey_empty_circle_small.svg",
    "cross.svg",
    "Inter_24pt-Regular.woff2",
    "Inter_24pt-Medium.woff2",
    "Inter_24pt-Bold.woff2",
    "Ferry-Black.woff2",
    "human_blue_shirt_manages_system_switch_button_surface_orange_mug.png",
    "blue_clouds_human_sit_on_cloud_holds_circle_with_tick.png",
    "man_woman_dark_clothes_carry_big_green_key.png",
    "main_user_photo.jpg",
    "mainstyle.css",
    "mainscript.js"
];

function MIMERecognizer(extension) {
    let contentType;

    switch(extension) {
        case "ico":
            contentType = "image/x-icon";
            break;
        case "svg":
            contentType = "image/svg+xml; charset=utf-8";
            break;
        case "woff2":
            contentType = "font/woff2";
            break;
        case "png":
            contentType = "image/png";
            break;
        case "jpg":
            contentType = "image/jpeg";
            break;
        case "css":
            contentType = "text/css; charset=utf-8";
            break;
        case "js":
            contentType = "text/javascript; charset=utf-8";
            break;
        default:
            contentType = "text/plain";
    }
    
    return contentType;
}
async function connectionsPoolCloser(connectionsPool) {
    try {
        await connectionsPool.end();
        console.log("Connections pool has successfully closed");
    }
    catch(poolClosingError) {
        console.log(`| Произошла ошибка. Ошибка внутри "connectionsPoolCloser". Ошибка при закрытии пула подключений к базе данных\n${poolClosingError} |`);
    }

    return Promise.resolve();
}

const serverObject = http.createServer((serverRequest, serverResponse) => {
    serverRequest.on("error", (serverRequestError) => {
        console.log(`| Произошла ошибка. Ошибка при получении запроса к серверу\n${serverRequestError} |`);
    });
    serverRequest.on("aborted", () => {
        console.log("Произошла ошибка. Запрос к серверу был прерван");
    });
    /*if((serverRequest.url === "http://localhost:3000/authorization" || serverRequest.url === "http://127.0.0.1:3000/authorization" ||
    serverRequest.url === "/authorization") && wasSignInRememberVariable.wasSignIn) {
        serverResponse.writeHead(302, { "Location": "/" }).end();
    }
    else */if(serverRequest.url === "/" || serverRequest.url === "http://localhost:3000/" || serverRequest.url === "http://127.0.0.1:3000/" ||
    serverRequest.url === "/index.html" || /*((*/serverRequest.url === "http://localhost:3000/authorization" || serverRequest.url === "http://127.0.0.1:3000/authorization" ||
    serverRequest.url === "/authorization"/*) && !wasSignInRememberVariable.wasSignIn)*/) {
        fs.readFile(path.join(__dirname, "index.html"), (indexError, indexData) => {
            if(indexError) {
                if(indexError.code === "ENOENT") {
                    console.log(`| Произошла ошибка. Ошибка в url запроса. Запрашиваемой директории не существует или файл не найден\n${indexError} |`);
                    serverResponse.statusCode = 404;
                    serverResponse.end();
                }
                else {
                    console.log(`| Произошла ошибка. Ошибка при чтении содержимого файла index.html\n${indexError} |`);
                    serverResponse.statusCode = 500;
                    serverResponse.end();
                }
            }
            else if(indexData) {
                serverResponse.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }).end(indexData);
            }
        });
    }
    // else if(serverRequest.url === "http://localhost:3000/sign-in-remember" || serverRequest.url === "http://127.0.0.1:3000/sign-in-remember" ||
    // serverRequest.url === "/sign-in-remember") {
    //     wasSignInRememberVariable.wasSignIn = true;
    //     serverResponse.statusCode = 200;
    //     serverResponse.end();
    // }
    // else if(serverRequest.url === "http://localhost:3000/reset-sign-in" || serverRequest.url === "http://127.0.0.1:3000/reset-sign-in" || serverRequest.url === "/reset-sign-in") {
    //     // setTimeout(() => {
    //     //     wasSignInRememberVariable.wasSignIn = false;
    //     //     serverResponse.statusCode = 200;
    //     //     serverResponse.end();
    //     // }, 500000);
    //     wasSignInRememberVariable.wasSignIn = false;
    //     serverResponse.statusCode = 200;
    //     serverResponse.end();
    // }
    else if(serverRequest.url === "/login"/*добавить headers.referer*/) {
        let clientRequestData = "";

        serverRequest.on("data", (clientDataChunk) => {
            clientRequestData += clientDataChunk.toString();
        });
        serverRequest.on("end", () => {
            const clientRequestBody = JSON.parse(clientRequestData);
            console.log(`clientRequestData — ${clientRequestData}`);
            // const toScanApiRequest = https.request("https://gateway.scan-interfax.ru/api/v1/account/login", {
            //     method: "POST",
            //     headers: { "Content-Type": "application/json" }
            // }, (scanApiResponse) => {
            //     let scanApiResponseData = "";

            //     scanApiResponse.on("data", (responseDataChunk) => {
            //         scanApiResponseData += responseDataChunk.toString();
            //     });
            //     scanApiResponse.on("end", () => {
            //         const scanApiResponseBody = JSON.parse(scanApiResponseData);

            //         console.log(scanApiResponseBody);
            //     });
            // });

            // toScanApiRequest.on("error", (scanApiRequestError) => {
            //     console.log(scanApiRequestError);
            //     serverResponse.statusCode = 502;
            //     serverResponse.end();
            // });
            // toScanApiRequest.write(JSON.stringify());
        });
        serverResponse.statusCode = 200;
        serverResponse.end();
    }
    else {
        if(
            serverRequest.headers.referer === "http://localhost:3000/" ||
            serverRequest.headers.referer === "http://127.0.0.1:3000/" ||
            serverRequest.headers.referer === "http://localhost:3000/build/styles/mainstyle.css" ||
            serverRequest.headers.referer === "http://127.0.0.1:3000/build/styles/mainstyle.css" ||
            serverRequest.headers.referer === "http://localhost:3000/styles/mainstyle.css" ||
            serverRequest.headers.referer === "http://127.0.0.1:3000/styles/mainstyle.css" ||
            serverRequest.headers.referer === "http://localhost:3000/authorization" ||
            serverRequest.headers.referer === "http://127.0.0.1:3000/authorization"
        ) {
            let requestPath = serverRequest.url.slice(0, serverRequest.url.lastIndexOf("/"));
            let requestFullFileName = serverRequest.url.slice(serverRequest.url.lastIndexOf("/") + 1);
            let requestFileExtension = serverRequest.url.slice(serverRequest.url.lastIndexOf(".") + 1);

            if(permittedFilesPathsArray.includes(requestPath)) {
                if(permittedFilesNamesArray.includes(requestFullFileName)) {
                    let MIMEType = MIMERecognizer(requestFileExtension);

                    fs.readFile(path.join(__dirname, serverRequest.url), (fileError, fileData) => {
                        if(fileError) {
                            if(fileError.code === "ENOENT") {
                                console.log(`| Произошла ошибка. Ошибка в url запроса. Запрашиваемой директории не существует или файл не найден\n${fileError} |`);
                                serverResponse.statusCode = 404;
                                serverResponse.end();
                            }
                            else {
                                console.log(`| Произошла ошибка. Ошибка при чтении содержимого файла ${requestFullFileName}\n${fileError} |`);
                                serverResponse.statusCode = 500;
                                serverResponse.end();
                            }
                        }
                        else if(fileData) {
                            serverResponse.writeHead(200, { "Content-Type": MIMEType }).end(fileData);
                        }
                    });
                }
                else {
                    console.log(`| Произошла ошибка. Ошибка в url запроса. Файл "${requestFullFileName}" не найден |`);
                    serverResponse.statusCode = 404;
                    serverResponse.end();
                }
            }
            else {
                console.log(`| Произошла ошибка. Ошибка в url запроса. Директории "${requestPath}" не существует |`);
                serverResponse.statusCode = 404;
                serverResponse.end();
            }
        }
        else {
            console.log("| Произошла ошибка. Запрос был вызван неразрешённым инициатором |");
            serverResponse.writeHead(400, { "Cache-Control": "no-store" }).end();
        }
    }
});

serverObject.on("clientError", (serverClientError, socket) => {
    console.log(`| Произошла ошибка. Ошибка в работе клиентского соединения\n${serverClientError} |`);
    if(socket.writable) {
        socket.end("HTTP/1.1 400 Bad Request\r\n\r\n");
    }
});
serverObject.on("error", async (serverError) => {
    console.log(`| Произошла ошибка в работе сервера\n${serverError} |`);
    console.log("Завершение всех процессов...");
    serverObject.close((serverClosingError) => {
        if(serverClosingError) {
            console.log(`| Произошла ошибка. Ошибка при остановке сервера. Не получилось остановить сервер\n${serverClosingError} |`);
        }
        else {
            console.log("Server has successfully stopped");
        }
    });
    serverObject.closeAllConnections();
    await connectionsPoolCloser(connectionsPool);
    process.exit(1);
});

async function databaseConnecter() {
    const connectionsPool = mysql.createPool({
        host: "al171.beget.tech",
        user: "al171_scan_db",
        database: "al171_scan_db",
        password: "11pfd7gHee",
        connectionLimit: 10,
        queueLimit: 20
    });

    let testConnection;

    try {
        testConnection = await connectionsPool.getConnection();
    }
    catch(DBConnectionError) {
        console.log(`| Произошла ошибка. Ошибка внутри "databaseConnecter". Ошибка при подключении к базе данных\n${DBConnectionError} |`);
        return Promise.reject(connectionsPool);
    }
    if(testConnection) {
        console.log("Database connection was successfully initialized");
        testConnection.release();

        return Promise.resolve();
    }
}

databaseConnecter().then(() => {
    serverObject.listen(scanServerPort, scanServerHost, () => console.log("Server has successfully started"));
}).catch(async (connectionsPool) => {
    console.log("Завершение всех процессов...");
    await connectionsPoolCloser(connectionsPool);
    process.exit(1);
})