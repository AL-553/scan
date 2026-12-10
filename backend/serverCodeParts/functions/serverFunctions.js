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
function ATCookieFinder(cookieHeader) {
    const separateCookies = cookieHeader.split(";");

    let cookieAccessToken;

    for(const cookie of separateCookies) {
        const [cookieName, cookieValue] = cookie.trim().split("=");

        if(cookieName === "accessToken") {
            cookieAccessToken = cookieValue;
            break;
        }
    }

    return cookieAccessToken;
}

module.exports = {
    MIMERecognizer,
    ATCookieFinder
}