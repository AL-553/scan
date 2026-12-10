const fs = require("node:fs");
const path = require("node:path");
const mysql = require("../node_modules/mysql2/promise");

const connectionsPool = mysql.createPool({
    host: "al171.beget.tech",
    user: "al171_scan_db",
    database: "al171_scan_db",
    password: "11pfd7gHee",
    ssl: {
        key: fs.readFileSync(path.join(__dirname, "ssl", "ssl_key.key")),
        cert: fs.readFileSync(path.join(__dirname, "ssl", "ssl_certificate.crt"))
    },
    connectionLimit: 20,
    waitForConnections: true,
    queueLimit: 20,
    maxIdle: 20,
    idleTimeout: 60000,
    enableKeepAlive: true,
    keepAliveInitialDelay: 10000
});

function webpackForDevClosing(webpackWatchingObject) {
    let isClosingError;

    webpackWatchingObject.close((closingError) => {
        if(closingError) {
            console.log("| Произошла ошибка. Ошибка при завершении процесса наблюдения за изменениями в файлах для сборки webpack'ом. Не получилось завершить этот" +
            ` процесс\n${closingError} |`);
            isClosingError = true;
        }
        else {
            console.log("Webpack watching proccess has successfully stopped");
            isClosingError = false;
        }
    });
    
    return isClosingError;
}
async function connectionsPoolCloser(connectionsPool) {
    try {
        await connectionsPool.end();
        console.log("Connections pool has successfully closed");

        return Promise.resolve();
    }
    catch(error) {
        console.log(`| Произошла ошибка. Ошибка при закрытии пула подключений к базе данных. Не получилось закрыть пул\n${error} |`);
        
        return Promise.reject();
    }
}

module.exports = {
    webpackWatchingObject: null,
    connectionsPool: connectionsPool,
    wasWebpackError: false,
    wasPRMessageAppeared: false,
    wasErrorBeforeSC: false,
    webpackForDevClosing: webpackForDevClosing,
    connectionsPoolCloser: connectionsPoolCloser
}