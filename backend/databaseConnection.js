const backendValuesObject = require("./backendValuesStorage.js");

async function databaseConnecter() {
    let testConnection;

    const connectionsPool = backendValuesObject.connectionsPool;

    console.log("Выполняется подключение к базе данных...");
    try {     
        testConnection = await connectionsPool.getConnection();
    }
    catch(DBConnectionError) {
        console.log(`| Произошла ошибка. Ошибка внутри "databaseConnecter". Ошибка при подключении к базе данных\n${DBConnectionError} |`);
        return Promise.reject();
    }
    if(testConnection) {
        console.log("Database connection was successfully initialized");
        testConnection.release();
        
        return Promise.resolve();
    }
}

module.exports = databaseConnecter