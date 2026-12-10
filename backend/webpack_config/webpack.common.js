const path = require("node:path");
const MiniCssExtractPlugin = require("../../node_modules/mini-css-extract-plugin");
const HtmlWebpackPlugin = require("../../node_modules/html-webpack-plugin");

module.exports = {
    resolve: {
        tsconfig: true,
        extensions: [".tsx", ".js", ".ts"]
    },
    context: path.join(__dirname, "../", "../", "src", "scripts"),
    entry: path.join(__dirname, "../", "../", "src", "scripts", "appRender.js"),
    module: {
        rules: [{
            test: /\.css$/i,
            exclude: /node_modules/,
            use: [
                {
                    loader: MiniCssExtractPlugin.loader,
                    options: {
                        defaultExport: true
                    }
                },
                {
                    loader: "css-loader",
                    options: {
                        url: false,
                        modules: {
                            namedExport: true,
                            localIdentName: "[local]"
                        }
                    }
                },
            ]
        },
        {
            test: /\.(tsx|ts|js)$/i,
            exclude: /node_modules/,
            use: "ts-loader"
        }]
    },
    plugins: [new MiniCssExtractPlugin({ filename: "styles/mainstyle.css" }), new HtmlWebpackPlugin(
        {
            filename: path.join(__dirname, "../", "../", "index.html"),
            template: path.join(__dirname, "../", "../", "src", "templates", "index_file.html"),
            inject: "head",
            minify: false,
            showErrors: false
        })
    ],
    output: { filename: "scripts/mainscript.js" }
}