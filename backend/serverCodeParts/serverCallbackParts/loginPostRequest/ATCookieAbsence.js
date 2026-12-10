const https = require("node:https");
const backendValuesObject = require("#root/backendValuesStorage.js");

const connectionsPool = backendValuesObject.connectionsPool;

async function ATCookieAbsenceHandler(serverRequest, serverResponse) {
    let clientRequestData = "";

    serverRequest.on("data", (clientDataChunk) => {
        clientRequestData += clientDataChunk.toString();
    });
    serverRequest.on("end", async () => {
        const clientRequestBody = JSON.parse(clientRequestData);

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
            let loginСomparisonQueryResult;

            try {
                loginСomparisonQueryResult = await databaseConnectionObject.query("SELECT * FROM Users_Data WHERE Login = ?;", [clientRequestBody.login]);
            }
            catch(comparisonQueryError) {
                console.log(`| Произошла ошибка. Ошибка при выполнении запроса информации об учётных данных пользователей к базе данных\n${comparisonQueryError} |`);
                databaseConnectionObject.release();
                serverResponse.statusCode = 500;
                serverResponse.end();
            }
            if(loginСomparisonQueryResult) {
                if(loginСomparisonQueryResult[0].length === 0) {
                    databaseConnectionObject.release();
                    serverResponse.statusCode = 400;
                    serverResponse.end("wrong login");
                }
                else {
                    if(clientRequestBody.password === loginСomparisonQueryResult[0][0].Password) {
                        const toScanApiRequest = https.request("https://gateway.scan-interfax.ru/api/v1/account/login", {
                            method: "POST",
                            headers: {
                                "Content-Type": "application/json",
                                "Accept": "application/json"
                            }
                        }, (scanApiResponse) => {
                            let scanApiResponseData = "";

                            scanApiResponse.on("data", (responseDataChunk) => {
                                scanApiResponseData += responseDataChunk.toString();
                            });
                            scanApiResponse.on("end", async () => {
                                if(scanApiResponse.statusCode === 200) {
                                    if(scanApiResponseData !== "") {
                                        const scanAPIResponseDataObject = JSON.parse(scanApiResponseData);

                                        if(scanAPIResponseDataObject) {
                                            if(typeof scanAPIResponseDataObject === "object" && !Array.isArray(scanAPIResponseDataObject)) {
                                                if(Object.hasOwn(scanAPIResponseDataObject, "accessToken") && Object.hasOwn(scanAPIResponseDataObject, "expire")) {
                                                    const tokenExpirationDate = scanAPIResponseDataObject.expire.slice(0, scanAPIResponseDataObject.expire.indexOf("T"));
                                                    const tokenExpirationTime = scanAPIResponseDataObject.expire.slice(scanAPIResponseDataObject.expire.indexOf("T") + 1,
                                                    scanAPIResponseDataObject.expire.indexOf("+"));
                                                    const tokenExpirationTimeOffset = scanAPIResponseDataObject.expire.slice(scanAPIResponseDataObject.expire.indexOf("T") + 9);

                                                    let insertSIDataQueryResult;

                                                    try {
                                                        insertSIDataQueryResult = await databaseConnectionObject.query("INSERT INTO Sign_In_Data (Access_Token," +
                                                        " Token_Expiration_Date_Time, Token_Expiration_Time_Offset, User_Data_ID) SELECT ?, ?, ?, ID FROM Users_Data WHERE" +
                                                        " Login = ?;",
                                                        [
                                                            scanAPIResponseDataObject.accessToken,
                                                            `${tokenExpirationDate} ${tokenExpirationTime}`,
                                                            tokenExpirationTimeOffset,
                                                            clientRequestBody.login
                                                        ]);
                                                    }
                                                    catch(insertQueryError) {
                                                        console.log("| Произошла ошибка. Ошибка при выполнении запроса к базе данных для добавления данных об авторизации" +
                                                        `\n${insertQueryError} |`);
                                                        databaseConnectionObject.release();
                                                        serverResponse.statusCode = 500;
                                                        serverResponse.end();
                                                    }
                                                    if(insertSIDataQueryResult) {
                                                        const tokenExpirationDateTime = scanAPIResponseDataObject.expire;
                                                        const GMTTEDateTime = new Date(tokenExpirationDateTime).toUTCString();

                                                        databaseConnectionObject.release();
                                                        serverResponse.writeHead(200, { "Set-Cookie": `accessToken=${scanAPIResponseDataObject.accessToken}; HttpOnly;` +
                                                        ` Path=/; Expires=${GMTTEDateTime}; SameSite=Lax` }).end();
                                                    }
                                                }
                                                else {
                                                    console.log("| Произошла ошибка. Ошибка при получении ответа по авторизации от scan-API (scanAPIResponseDataObject не" +
                                                    " имеет необходимых свойств) |");
                                                    databaseConnectionObject.release();
                                                    serverResponse.statusCode = 502;
                                                    serverResponse.end();
                                                }
                                            }
                                            else {
                                                console.log("| Произошла ошибка. Ошибка при получении ответа по авторизации от scan-API (scanAPIResponseDataObject не" +
                                                " является объектом) |");
                                                databaseConnectionObject.release();
                                                serverResponse.statusCode = 502;
                                                serverResponse.end();
                                            }
                                        }
                                        else {
                                            console.log("| Произошла ошибка. Ошибка при получении ответа по авторизации от scan-API (scanAPIResponseDataObject имеет" +
                                            " неправильное значение) |");
                                            databaseConnectionObject.release();
                                            serverResponse.statusCode = 502;
                                            serverResponse.end();
                                        }
                                    }
                                    else {
                                        console.log("| Произошла ошибка. Ошибка при получении ответа по авторизации от scan-API (scanApiResponseData имеет неправильное" +
                                        " значение) |");
                                        databaseConnectionObject.release();
                                        serverResponse.statusCode = 502;
                                        serverResponse.end();
                                    }
                                }
                                else {
                                    console.log("| Произошла ошибка. Ошибка при получении ответа по авторизации от scan-API (scanApiResponse.statusCode не равно 200) |");
                                    databaseConnectionObject.release();
                                    serverResponse.statusCode = 502;
                                    if(scanApiResponse.statusCode === 401) {
                                        serverResponse.end("401");
                                    }
                                    else {
                                        serverResponse.end();
                                    }
                                }
                            });
                        });

                        toScanApiRequest.on("error", (scanApiRequestError) => {
                            console.log(`| Произошла ошибка. Ошибка при отправке запроса на авторизацию к scan-API\n${scanApiRequestError} |`);
                            databaseConnectionObject.release();
                            serverResponse.statusCode = 500;
                            serverResponse.end();
                        });
                        toScanApiRequest.write(JSON.stringify(clientRequestBody));
                        toScanApiRequest.end();
                    }
                    else {
                        databaseConnectionObject.release();
                        serverResponse.statusCode = 400;
                        serverResponse.end("wrong password");
                    }
                }
            }
        }
    });
}

module.exports = ATCookieAbsenceHandler