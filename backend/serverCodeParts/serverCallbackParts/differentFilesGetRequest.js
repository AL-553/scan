const fs = require("node:fs");
const path = require("node:path");

const { permittedFilesPathsArray, permittedFilesNamesArray } = require("../constants/serverConstants.js");
const { MIMERecognizer } = require("../functions/serverFunctions.js");

function DFGetRequestHandler(serverRequest, serverResponse) {
    let requestPath = serverRequest.url.slice(0, serverRequest.url.lastIndexOf("/"));
    let requestFullFileName = serverRequest.url.slice(serverRequest.url.lastIndexOf("/") + 1);
    let requestFileExtension = serverRequest.url.slice(serverRequest.url.lastIndexOf(".") + 1);

    if(permittedFilesPathsArray.includes(requestPath)) {
        if(permittedFilesNamesArray.includes(requestFullFileName)) {
            let MIMEType = MIMERecognizer(requestFileExtension);

            fs.readFile(path.join(__dirname, process.env.ROOT_BACK_PATH, serverRequest.url), (fileError, fileData) => {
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

module.exports = DFGetRequestHandler