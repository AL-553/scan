const fs = require("node:fs");
const path = require("node:path");

function rootGetRequestHandler(serverResponse) {
    fs.readFile(path.join(__dirname, process.env.ROOT_BACK_PATH, "index.html"), (indexError, indexData) => {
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

module.exports = rootGetRequestHandler