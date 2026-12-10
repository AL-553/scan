const backendValuesObject = require("#root/backendValuesStorage.js");
const rootGetRequestHandler = require("./serverCallbackParts/rootGetRequest.js");
const ATCookieAvailabilityHandler = require("./serverCallbackParts/loginPostRequest/ATCookieAvailability.js");
const ATCookieAbsenceHandler = require("./serverCallbackParts/loginPostRequest/ATCookieAbsence.js");
const DFGetRequestHandler = require("./serverCallbackParts/differentFilesGetRequest.js");
const { ATCookieFinder } = require("./functions/serverFunctions.js");

const connectionsPool = backendValuesObject.connectionsPool;

async function serverCallback(serverRequest, serverResponse) {
    serverRequest.on("error", (serverRequestError) => {
        console.log(`| Произошла ошибка. Ошибка при получении запроса к серверу\n${serverRequestError} |`);
    });
    serverRequest.on("aborted", () => {
        console.log("| Произошла ошибка. Запрос к серверу был прерван |");
    });
    if((serverRequest.url === "/" || serverRequest.url === "https://localhost:3000/" || serverRequest.url === "https://127.0.0.1:3000/" || serverRequest.url ===
    "/index.html") && serverRequest.method === "GET") {
        rootGetRequestHandler(serverResponse);
    }
    else if((serverRequest.url === "/authorization" || serverRequest.url === "https://localhost:3000/authorization" || serverRequest.url ===
    "https://127.0.0.1:3000/authorization") && serverRequest.method === "GET") {
        if(serverRequest.headers.cookie) {
            ATCookieAvailabilityHandler(serverRequest, serverResponse, "/authorization");
        }
        else {
            rootGetRequestHandler(serverResponse);
        }
    }
    else if((serverRequest.url === "/" || serverRequest.url === "https://localhost:3000/" || serverRequest.url === "https://127.0.0.1:3000/" ||
    serverRequest.url === "/index.html" || serverRequest.url === "/authorization" || serverRequest.url === "https://localhost:3000/authorization" || serverRequest.url ===
    "https://127.0.0.1:3000/authorization") && serverRequest.method !== "GET") {
        serverResponse.statusCode = 400;
        serverResponse.end();
    }
    else if(serverRequest.url === "/login" && serverRequest.method === "POST") {
        if(serverRequest.headers.cookie) {
            ATCookieAvailabilityHandler(serverRequest, serverResponse, "/login");
        }
        else {
            ATCookieAbsenceHandler(serverRequest, serverResponse);
        }
    }
    else if(serverRequest.url === "/login" && serverRequest.method !== "POST" || serverRequest.url === "https://localhost:3000/login" || serverRequest.url ===
    "https://127.0.0.1:3000/login") {
        serverResponse.statusCode = 400;
        serverResponse.end();
    }
    else if(serverRequest.url === "/get_sign_in_state" && serverRequest.method === "POST") {
        if(serverRequest.headers.cookie) {
            let clientRequestData = "";

            serverRequest.on("data", (clientDataChunk) => {
                clientRequestData += clientDataChunk.toString();
            });
            serverRequest.on("end", async () => {
                const clientRequestBody = JSON.parse(clientRequestData);
                const cookieAccessToken = ATCookieFinder(serverRequest.headers.cookie);

                if(cookieAccessToken) {
                    let databaseConnectionObject;

                    try {
                        databaseConnectionObject = await connectionsPool.getConnection();
                    }
                    catch(DBConnectionGettingError) {
                        console.log(`| Произошла ошибка. Ошибка при запросе выдачи соединения с базой данных\n${DBConnectionGettingError} |`);
                        serverResponse.statusCode = 500;
                        serverResponse.end();
                    }
                    if(databaseConnectionObject) {
                        let ATFindingQueryResult;

                        try {
                            ATFindingQueryResult = await databaseConnectionObject.query("SELECT Access_Token FROM Sign_In_Data WHERE Access_Token = ?;", [cookieAccessToken]);
                        }
                        catch(findingQueryError) {
                            console.log("| Произошла ошибка. Ошибка при выполнении запроса к базе данных для поиска соответствующего токена доступа для авторизации" +
                            `\n${findingQueryError} |`);
                            databaseConnectionObject.release();
                            serverResponse.statusCode = 500;
                            serverResponse.end();
                        }
                        if(ATFindingQueryResult) {
                            if(ATFindingQueryResult[0].length === 0) {
                                databaseConnectionObject.release();
                                serverResponse.statusCode = 400;
                                serverResponse.end();
                            }
                            else {
                                let UIGettingQueryResult;

                                try {
                                    UIGettingQueryResult = await databaseConnectionObject.query("SELECT User_Data_ID FROM Sign_In_Data WHERE Access_Token = ?;",
                                    [cookieAccessToken]);
                                }
                                catch(UIGettingQueryError) {
                                    console.log("| Произошла ошибка. Ошибка при выполнении запроса к базе данных для получения данных о пользователе" +
                                    `\n${UIGettingQueryError} |`);
                                    databaseConnectionObject.release();
                                    serverResponse.statusCode = 500;
                                    serverResponse.end();
                                }
                                if(UIGettingQueryResult) {
                                    console.log("UIGettingQueryResult —");
                                    console.log(UIGettingQueryResult);

                                    databaseConnectionObject.release();
                                    serverResponse.statusCode = 500;
                                    serverResponse.end();
                                    // let UDGettingQueryResult, UDGettingQueryText;

                                    // if(clientRequestBody === "/") {
                                    //     UDGettingQueryText = "SELECT Users_Data.Name, Users_Data.Plan, Users_Data.Profile_Photo_filename," +
                                    //     " Accounts_Data.Used_Companies_Amount, Accounts_Data.Companies_Limit FROM Users_Data INNER JOIN Accounts_Data ON Users_Data.ID =" +
                                    //     " Accounts_Data.User_Data_ID WHERE Users_Data.ID = ?;";
                                    // }
                                    // else {
                                    //     UDGettingQueryText = "SELECT Users_Data.Name, Users_Data.Profile_Photo_filename, Accounts_Data.Used_Companies_Amount," +
                                    //     " Accounts_Data.Companies_Limit FROM Users_Data INNER JOIN Accounts_Data ON Users_Data.ID = Accounts_Data.User_Data_ID WHERE" +
                                    //     " Users_Data.ID = ?;";
                                    // }
                                    // try {
                                    //     UDGettingQueryResult = await databaseConnectionObject.query(UDGettingQueryText, []);
                                    // }
                                    // catch(UDGettingQueryError) {
                                    //     console.log(`| Произошла ошибка. Ошибка при выполнении запроса к базе данных для получения данных о пользователе\n${UDGettingQueryError} |`);
                                    //     databaseConnectionObject.release();
                                    //     serverResponse.statusCode = 500;
                                    //     serverResponse.end();
                                    // }
                                }
                            }
                        }
                    }
                }
                else {
                    serverResponse.statusCode = 200;
                    serverResponse.end("not signed in");
                }
            });
        }
        else {
            serverResponse.statusCode = 200;
            serverResponse.end("not signed in");
        }
    }
    else if(serverRequest.url === "/get_sign_in_state" && serverRequest.method !== "POST" || serverRequest.url === "https://localhost:3000/get_sign_in_state" ||
    serverRequest.url === "https://127.0.0.1:3000/get_sign_in_state") {
        serverResponse.statusCode = 400;
        serverResponse.end();
    }
    else if(serverRequest.method === "GET") {
        DFGetRequestHandler(serverRequest, serverResponse);
    }
    else {
        serverResponse.statusCode = 400;
        serverResponse.end();
    }
}

module.exports = serverCallback