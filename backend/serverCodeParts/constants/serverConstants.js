const fs = require("node:fs");
const path = require("node:path");

const serverOptionsObject = {
    sslKey: fs.readFileSync(path.join(__dirname, "../", "../", "ssl", "ssl_key.key")),
    sslCertificate: fs.readFileSync(path.join(__dirname, "../", "../", "ssl", "ssl_certificate.crt"))
};
const permittedFilesPathsArray = [
    "/src/assets/icons",
    "/src/assets/fonts/Inter",
    "/src/assets/fonts/Ferry",
    "/src/components/authorization_page/AuthorizationContentContainer/assets/images",
    "/src/components/authorization_page/AuthorizationContentContainer/AuthorizationForm/assets/icons",
    "/src/components/authorization_page/AuthorizationContentContainer/AuthorizationForm/AuthorizationFormFooter/assets/icons",
    "/src/components/common/Footer/assets/icons",
    "/src/components/common/Header/assets/icons",
    "/src/components/common/Loader/assets/icons",
    "/src/components/main_page/MainContentContainer/assets/images",
    "/src/components/main_page/MainContentContainer/MainInfoContainer/assets/images",
    "/src/components/main_page/MainContentContainer/PlansContainer/PlanCard/assets/icons",
    "/src/components/main_page/MainContentContainer/SelfPresentationContainer/SelfPresentationCard/assets/icons",
    "/src/components/main_page/MainContentContainer/SelfPresentationContainer/assets/icons",
    "/src/components/main_page/SignInResetModalWindow/assets/icons",
    "/src/components/authorization_page/AuthorizationContentContainer/AuthorizationForm/PasswordInput/assets/icons",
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

module.exports = {
    serverOptionsObject,
    permittedFilesPathsArray,
    permittedFilesNamesArray
}