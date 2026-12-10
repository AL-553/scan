const backendValuesObject = require("#root/backendValuesStorage.js");
const { ATCookieFinder } = require("../../functions/serverFunctions.js");
const ATCookieAbsenceHandler = require("./ATCookieAbsence.js");
const rootGetRequestHandler = require("../rootGetRequest.js");

const connectionsPool = backendValuesObject.connectionsPool;

async function ATCookieAvailabilityHandler(serverRequest, serverResponse, whichRoute) {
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
                    if(whichRoute === "/authorization") {
                        databaseConnectionObject.release();
                        serverResponse.writeHead(302, { "Location": "/" }).end();
                    }
                    else if(whichRoute === "/login") {
                        databaseConnectionObject.release();
                        serverResponse.statusCode = 409;
                        serverResponse.end();
                    }
                }
            }
        }
    }
    else {
        if(whichRoute === "/authorization") {
            rootGetRequestHandler(serverResponse);
        }
        else if(whichRoute === "/login") {
            ATCookieAbsenceHandler(serverRequest, serverResponse);
        }
    }
}

module.exports = ATCookieAvailabilityHandler